// Supabase Edge Function (Deno) – WebAuthn (SimpleWebAuthn)
// Endpoints:
//  POST /webauthn/registration/options
//  POST /webauthn/registration/verify
//  POST /webauthn/authentication/options
//  POST /webauthn/authentication/verify
//
// Env requis (projet Supabase → Function):
//  - SUPABASE_URL
//  - SUPABASE_SERVICE_ROLE_KEY
//  - RP_ID (ex: yourdomain.com ou localhost)
//  - RP_NAME (ex: Gestion Matériaux)
//  - ORIGIN (ex: https://yourdomain.com ou http://localhost:3000)

// Deno peut importer des packages npm via le préfixe npm:
import {
  generateRegistrationOptions,
  verifyRegistrationResponse,
  generateAuthenticationOptions,
  verifyAuthenticationResponse,
} from 'npm:@simplewebauthn/server@9.0.3';
import { createClient } from 'npm:@supabase/supabase-js@2.45.4';

// Types utiles
type RegistrationOptionsJSON = Awaited<ReturnType<typeof generateRegistrationOptions>>;
type AuthenticationOptionsJSON = Awaited<ReturnType<typeof generateAuthenticationOptions>>;

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
);

const rpID = Deno.env.get('RP_ID')!;
const rpName = Deno.env.get('RP_NAME') || 'Gestion Matériaux';
const origin = Deno.env.get('ORIGIN')!;

// Stockage de challenge éphémère (mémoire). En prod, utiliser KV/DB/Redis si besoin multi-instance.
const challengeStore = new Map<string, string>(); // key=email

function json(data: unknown, init?: ResponseInit) {
  return new Response(JSON.stringify(data), {
    headers: { 'content-type': 'application/json' },
    ...init,
  });
}

async function registrationOptions(req: Request) {
  const { email } = await req.json();
  if (!email) return json({ error: 'email required' }, { status: 400 });

  const { data: creds } = await supabase
    .from('webauthn_credentials')
    .select('credential_id')
    .eq('user_email', email);

  const excludeCredentials = (creds || []).map((c) => ({
    id: c.credential_id,
    type: 'public-key' as const,
  }));

  const options: RegistrationOptionsJSON = await generateRegistrationOptions({
    rpID,
    rpName,
    userName: email,
    userID: email, // identifiant stable côté RP
    authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required' },
    attestationType: 'none',
    excludeCredentials,
  });

  challengeStore.set(email, options.challenge);
  return json(options);
}

async function registrationVerify(req: Request) {
  const body = await req.json();
  const { email, deviceName, response } = body ?? {};
  if (!email || !response) return json({ error: 'invalid body' }, { status: 400 });

  const expectedChallenge = challengeStore.get(email);
  if (!expectedChallenge) return json({ error: 'no challenge' }, { status: 400 });

  const verification = await verifyRegistrationResponse({
    response,
    expectedChallenge,
    expectedOrigin: origin,
    expectedRPID: rpID,
    requireUserVerification: true,
  });

  if (!verification.verified || !verification.registrationInfo) {
    return json({ verified: false }, { status: 400 });
  }

  const { credentialID, credentialPublicKey, counter, aaguid } = verification.registrationInfo;

  await supabase.from('webauthn_credentials').insert({
    user_email: email,
    device_name: deviceName || null,
    credential_id: credentialID.toString('base64url'),
    public_key: credentialPublicKey.toString('base64'),
    counter,
    aaguid: aaguid ? aaguid.toString() : null,
  });

  challengeStore.delete(email);
  return json({ verified: true });
}

async function authenticationOptions(req: Request) {
  const { email } = await req.json();
  if (!email) return json({ error: 'email required' }, { status: 400 });

  const { data: creds } = await supabase
    .from('webauthn_credentials')
    .select('credential_id')
    .eq('user_email', email);

  const allowCredentials = (creds || []).map((c) => ({
    id: c.credential_id,
    type: 'public-key' as const,
    transports: ['internal' as const],
  }));

  const options: AuthenticationOptionsJSON = await generateAuthenticationOptions({
    rpID,
    allowCredentials,
    userVerification: 'required',
  });

  challengeStore.set(email, options.challenge);
  return json(options);
}

async function authenticationVerify(req: Request) {
  const body = await req.json();
  const { email, credentialId, response } = body ?? {};
  if (!email || !response || !credentialId) return json({ error: 'invalid body' }, { status: 400 });

  const expectedChallenge = challengeStore.get(email);
  if (!expectedChallenge) return json({ error: 'no challenge' }, { status: 400 });

  const { data: rows } = await supabase
    .from('webauthn_credentials')
    .select('*')
    .eq('user_email', email);

  const cred = (rows || []).find((r) => r.credential_id === credentialId || r.credential_id === response.id);
  if (!cred) return json({ error: 'credential not found' }, { status: 404 });

  const verification = await verifyAuthenticationResponse({
    response,
    expectedChallenge,
    expectedOrigin: origin,
    expectedRPID: rpID,
    requireUserVerification: true,
    authenticator: {
      credentialID: Buffer.from(cred.credential_id, 'base64url'),
      credentialPublicKey: Buffer.from(cred.public_key, 'base64'),
      counter: cred.counter || 0,
    },
  });

  if (!verification.verified || !verification.authenticationInfo) {
    return json({ verified: false }, { status: 400 });
  }

  await supabase
    .from('webauthn_credentials')
    .update({ counter: verification.authenticationInfo.newCounter })
    .eq('credential_id', cred.credential_id);

  challengeStore.delete(email);
  return json({ verified: true });
}

// Router simple
serve(async (req: Request) => {
  const url = new URL(req.url);
  const path = url.pathname.replace(/^\/?webauthn/, '');
  try {
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors() });

    if (req.method === 'POST' && path === '/registration/options') return withCors(await registrationOptions(req));
    if (req.method === 'POST' && path === '/registration/verify') return withCors(await registrationVerify(req));
    if (req.method === 'POST' && path === '/authentication/options') return withCors(await authenticationOptions(req));
    if (req.method === 'POST' && path === '/authentication/verify') return withCors(await authenticationVerify(req));

    return withCors(json({ ok: true, info: 'webauthn edge function' }));
  } catch (e) {
    console.error('Edge error:', e);
    return withCors(json({ error: (e as Error).message }, { status: 500 }));
  }
});

function cors() {
  return {
    'access-control-allow-origin': '*',
    'access-control-allow-headers': '*',
    'access-control-allow-methods': 'POST,OPTIONS',
  } as Record<string, string>;
}
function withCors(res: Response) {
  const headers = new Headers(res.headers);
  Object.entries(cors()).forEach(([k, v]) => headers.set(k, v));
  return new Response(res.body, { status: res.status, headers });
}






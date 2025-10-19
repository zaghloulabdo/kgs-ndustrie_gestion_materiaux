// Client WebAuthn (Face ID) — appelle les endpoints Edge Function (serveur)
// Configurez REACT_APP_WEBAUTHN_BASE_URL dans .env(.local), ex:
//   https://<project>.functions.supabase.co/webauthn

const BASE = process.env.REACT_APP_WEBAUTHN_BASE_URL || '';

function b64urlToArrayBuffer(b64url) {
  const pad = '='.repeat((4 - (b64url.length % 4)) % 4);
  const base64 = (b64url + pad).replace(/-/g, '+').replace(/_/g, '/');
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}

function arrayBufferToB64(arrayBuffer) {
  const bytes = new Uint8Array(arrayBuffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

export async function getRegistrationOptions(email) {
  const res = await fetch(`${BASE}/registration/options`, {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email })
  });
  if (!res.ok) throw new Error('Erreur options enregistrement');
  const opts = await res.json();
  // Transformer challenge et user.id en ArrayBuffer
  opts.challenge = b64urlToArrayBuffer(opts.challenge);
  if (opts.user && typeof opts.user.id === 'string') {
    opts.user.id = new TextEncoder().encode(opts.user.id);
  }
  if (Array.isArray(opts.excludeCredentials)) {
    opts.excludeCredentials = opts.excludeCredentials.map(c => ({ ...c, id: b64urlToArrayBuffer(c.id) }));
  }
  return opts;
}

export async function verifyRegistration(email, deviceName, cred) {
  const payload = {
    email,
    deviceName,
    response: {
      id: cred.id,
      rawId: arrayBufferToB64(cred.rawId),
      type: cred.type,
      response: {
        attestationObject: arrayBufferToB64(cred.response.attestationObject),
        clientDataJSON: arrayBufferToB64(cred.response.clientDataJSON)
      }
    }
  };
  const res = await fetch(`${BASE}/registration/verify`, {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Vérification enregistrement échouée');
  return res.json();
}

export async function getAuthenticationOptions(email) {
  const res = await fetch(`${BASE}/authentication/options`, {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email })
  });
  if (!res.ok) throw new Error('Erreur options authentification');
  const opts = await res.json();
  opts.challenge = b64urlToArrayBuffer(opts.challenge);
  if (Array.isArray(opts.allowCredentials)) {
    opts.allowCredentials = opts.allowCredentials.map(c => ({ ...c, id: b64urlToArrayBuffer(c.id) }));
  }
  return opts;
}

export async function verifyAuthentication(email, assertion) {
  const payload = {
    email,
    credentialId: assertion.id,
    response: {
      id: assertion.id,
      rawId: arrayBufferToB64(assertion.rawId),
      type: assertion.type,
      response: {
        authenticatorData: arrayBufferToB64(assertion.response.authenticatorData),
        clientDataJSON: arrayBufferToB64(assertion.response.clientDataJSON),
        signature: arrayBufferToB64(assertion.response.signature),
        userHandle: assertion.response.userHandle ? arrayBufferToB64(assertion.response.userHandle) : null
      }
    }
  };
  const res = await fetch(`${BASE}/authentication/verify`, {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error("Vérification d'authentification échouée");
  return res.json();
}

export default {
  getRegistrationOptions,
  verifyRegistration,
  getAuthenticationOptions,
  verifyAuthentication
};






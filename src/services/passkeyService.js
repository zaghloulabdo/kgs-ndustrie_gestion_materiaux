// Passkey (WebAuthn) helper – démo côté client uniquement (sans vérification serveur)
// Objectif: permettre Face ID / empreinte pour déverrouiller l'app, APRES une première connexion.

const STORAGE_KEY = 'gm_passkey_credential';

function textToBuffer(str) {
  const enc = new TextEncoder();
  return enc.encode(str);
}

function bufferToBase64url(buf) {
  const bytes = new Uint8Array(buf);
  let binary = '';
  bytes.forEach(b => binary += String.fromCharCode(b));
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64urlToBuffer(base64url) {
  const pad = '='.repeat((4 - (base64url.length % 4)) % 4);
  const base64 = (base64url + pad).replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(base64);
  const array = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) array[i] = raw.charCodeAt(i);
  return array.buffer;
}

function generateChallenge() {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return array.buffer;
}

export const passkeyService = {
  isSupported() {
    return !!(window.PublicKeyCredential && typeof window.PublicKeyCredential === 'function');
  },

  getStoredCredential() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  async register(email, deviceName) {
    if (!this.isSupported()) throw new Error('Passkey non supporté');
    if (!email) throw new Error('Email requis');

    const publicKey = {
      challenge: generateChallenge(),
      rp: { name: 'Gestion Matériaux', id: window.location.hostname },
      user: {
        id: textToBuffer(email),
        name: email,
        displayName: email
      },
      pubKeyCredParams: [{ type: 'public-key', alg: -7 }], // ES256
      authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'preferred' },
      timeout: 60000,
      attestation: 'none'
    };

    const cred = await navigator.credentials.create({ publicKey });
    if (!cred) throw new Error('Création passkey annulée');

    const credentialId = bufferToBase64url(cred.rawId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ credentialId, email, deviceName: deviceName || '' }));
    return { credentialId, email, deviceName };
  },

  async authenticate() {
    if (!this.isSupported()) throw new Error('Passkey non supporté');
    const stored = this.getStoredCredential();
    if (!stored?.credentialId) throw new Error('Aucune passkey enregistrée');

    const publicKey = {
      challenge: generateChallenge(),
      allowCredentials: [
        {
          type: 'public-key',
          id: base64urlToBuffer(stored.credentialId),
          transports: ['internal']
        }
      ],
      userVerification: 'preferred',
      timeout: 60000
    };

    const assertion = await navigator.credentials.get({ publicKey });
    if (!assertion) throw new Error('Authentification annulée');
    return stored; // email + credentialId + deviceName
  },

  forgetDevice() {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  }
};

export default passkeyService;



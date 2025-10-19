import React, { useEffect, useState } from 'react';
import { authService } from '../services/authService';
import cameraFaceId from '../services/cameraFaceIdService';

const ALLOWED_EMAIL = process.env.REACT_APP_ALLOWED_EMAIL || '';

const Login = ({ onSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  // const [deviceName, setDeviceName] = useState('Mon iPhone'); // désactivé

  useEffect(() => {
    const { data: sub } = authService.onAuthStateChange(session => {
      if (session && (!ALLOWED_EMAIL || session.user?.email === ALLOWED_EMAIL)) {
        onSuccess?.(session);
      } else if (session && ALLOWED_EMAIL && session.user?.email !== ALLOWED_EMAIL) {
        // Déconnecter si l'email n'est pas autorisé
        authService.signOut();
        setError("Cet email n'est pas autorisé à accéder à l'application.");
      }
    });
    return () => sub?.subscription?.unsubscribe?.();
  }, [onSuccess]);

  const signIn = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (ALLOWED_EMAIL && email !== ALLOWED_EMAIL) {
        throw new Error("Email non autorisé");
      }
      await authService.signInWithPassword(email, password);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // const prefersPasskey = !!(window.PublicKeyCredential); // désactivé

  return (
    <div style={{ minHeight: '70vh', display: 'grid', placeItems: 'center' }}>
      <div className="card" style={{ maxWidth: 480, width: '100%', padding: 24, backdropFilter: 'blur(6px)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <div className="brand-badge">GM</div>
          <div style={{ fontWeight: 800, fontSize: 18 }}>Connexion</div>
        </div>

        {error && (
          <div style={{ background: 'rgba(220,53,69,0.1)', color: '#dc3545', padding: 10, borderRadius: 8, marginBottom: 12 }}>
            ❌ {error}
          </div>
        )}

        <form onSubmit={signIn} style={{ display: 'grid', gap: 10 }}>
          <div style={{ display: 'grid', gap: 6 }}>
            <label>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
              style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #dee2e6' }} />
          </div>
          <div style={{ display: 'grid', gap: 6 }}>
            <label>Mot de passe</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required
              style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #dee2e6' }} />
          </div>
          <button className="primary-btn" type="submit" disabled={loading}>{loading ? 'Connexion…' : 'Se connecter'}</button>
        </form>

        <div style={{ marginTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button className="ghost-btn" onClick={async () => {
            try {
              await authService.resetPassword(email);
              setResetSent(true);
            } catch (e) {
              setError(e.message);
            }
          }}>
            Mot de passe oublié
          </button>
          <button className="ghost-btn" onClick={() => authService.signOut()}>Se déconnecter</button>
        </div>

        {resetSent && (
          <div style={{ marginTop: 8, color: 'var(--muted)', fontSize: 13 }}>
            Email de réinitialisation envoyé (si l’adresse est valide).
          </div>
        )}

        <div style={{ marginTop: 18 }}>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>Face ID (caméra) – Démo</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button className="ghost-btn" onClick={async () => {
              try {
                const res = await cameraFaceId.enroll();
                if (res.ok) alert('Visage enregistré (local).');
              } catch (e) {
                setError(e.message);
              }
            }}>Enregistrer mon visage</button>
            <button className="ghost-btn" onClick={async () => {
              try {
                const res = await cameraFaceId.verify();
                if (res.ok) {
                  if (ALLOWED_EMAIL && email !== ALLOWED_EMAIL) throw new Error('Email non autorisé');
                  onSuccess?.({ user: { email } });
                } else {
                  setError('Face ID non reconnu.');
                }
              } catch (e) {
                setError(e.message);
              }
            }}>Se connecter avec Face ID</button>
            <button className="ghost-btn" onClick={() => cameraFaceId.clear()}>Effacer Face ID</button>
          </div>
          <div style={{ marginTop: 6, fontSize: 12, color: 'var(--muted)' }}>
            Note: Démonstration locale (aHash) — pour la production, utilisez WebAuthn.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;



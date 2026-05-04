import { useState, useEffect, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { Icons } from '../components/Icons';
import { BLUE, BLUE_DARK, ORANGE, INK, INK_3, HAIR, BG, RED } from '../lib/theme';

export default function LoginPage() {
  const { login, user, loading } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) navigate('/', { replace: true });
  }, [user, navigate]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await login(username, password);
      navigate('/', { replace: true });
    } catch {
      setError('Usuario o contrase\u00f1a incorrectos');
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: '-apple-system, system-ui, sans-serif' }}>
      <div style={{
        flex: 1, background: `linear-gradient(135deg, ${BLUE} 0%, ${BLUE_DARK} 55%, #062878 100%)`,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        color: '#fff', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -120, right: -120, width: 320, height: 320, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.08)' }} />
        <div style={{ position: 'absolute', bottom: -140, left: -80, width: 280, height: 280, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,107,53,0.3), transparent 70%)' }} />
        <div style={{ width: 60, height: 60, borderRadius: 16, background: ORANGE, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
          {Icons.logo(32)}
        </div>
        <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: -0.8, marginBottom: 8 }}>Banco Online</div>
        <div style={{ fontSize: 15, color: 'rgba(255,255,255,0.7)', maxWidth: 300, textAlign: 'center', lineHeight: 1.5 }}>
          Tu banco digital. Simple, seguro y siempre disponible.
        </div>
      </div>

      <div style={{ width: 480, background: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 48 }}>
        <div style={{ width: '100%', maxWidth: 360 }}>
          <div style={{ fontSize: 24, fontWeight: 700, color: INK, letterSpacing: -0.5, marginBottom: 6 }}>Iniciar sesi&oacute;n</div>
          <div style={{ fontSize: 14, color: INK_3, marginBottom: 32 }}>Ingres&aacute; tus credenciales para acceder</div>

          {error && (
            <div style={{ padding: '10px 14px', borderRadius: 10, background: 'rgba(217,76,76,0.08)', color: RED, fontSize: 13, fontWeight: 600, marginBottom: 16 }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <label style={{ fontSize: 12, fontWeight: 600, color: INK_3, textTransform: 'uppercase', letterSpacing: 0.4, display: 'block', marginBottom: 6 }}>
              Usuario
            </label>
            <input
              value={username}
              onChange={e => setUsername(e.target.value)}
              style={{
                width: '100%', padding: '12px 14px', borderRadius: 12,
                border: `1.5px solid ${HAIR}`, fontSize: 14, color: INK,
                outline: 'none', background: BG, marginBottom: 18,
                boxSizing: 'border-box',
              }}
              placeholder="tu usuario"
              autoFocus
            />

            <label style={{ fontSize: 12, fontWeight: 600, color: INK_3, textTransform: 'uppercase', letterSpacing: 0.4, display: 'block', marginBottom: 6 }}>
              Contrase&ntilde;a
            </label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              style={{
                width: '100%', padding: '12px 14px', borderRadius: 12,
                border: `1.5px solid ${HAIR}`, fontSize: 14, color: INK,
                outline: 'none', background: BG, marginBottom: 28,
                boxSizing: 'border-box',
              }}
              placeholder="********"
            />

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%', padding: '14px 0', borderRadius: 12,
                background: BLUE, color: '#fff', border: 'none',
                fontSize: 15, fontWeight: 700, cursor: loading ? 'wait' : 'pointer',
                boxShadow: '0 6px 14px rgba(10,92,255,0.25)',
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading ? 'Ingresando...' : 'Ingresar'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

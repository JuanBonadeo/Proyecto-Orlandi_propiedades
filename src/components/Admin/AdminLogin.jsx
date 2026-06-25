import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import './adminPanel.css';

// Traduce los códigos de error de Firebase Auth a mensajes claros en español.
function traducirError(code) {
  switch (code) {
    case 'auth/invalid-email':
      return 'El correo no es válido.';
    case 'auth/user-disabled':
      return 'Este usuario está deshabilitado.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Correo o contraseña incorrectos.';
    case 'auth/too-many-requests':
      return 'Demasiados intentos. Probá de nuevo en unos minutos.';
    case 'auth/network-request-failed':
      return 'Problema de conexión. Revisá tu internet.';
    default:
      return 'No se pudo iniciar sesión. Intentá de nuevo.';
  }
}

export default function AdminLogin() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email.trim(), password);
      // Al iniciar sesión, onAuthStateChanged actualiza el estado y se muestra el panel.
    } catch (err) {
      setError(traducirError(err?.code));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin">
      <div className="adminLogin">
        <form className="adminLogin__card" onSubmit={handleSubmit}>
          <h1 className="adminLogin__title">Panel de administración</h1>
          <p className="adminLogin__subtitle">
            Ingresá tus datos para administrar las propiedades
          </p>

          {error && <div className="adminLogin__error">{error}</div>}

          <div className="field">
            <label htmlFor="admin-email">Correo</label>
            <input
              id="admin-email"
              className="input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="admin-password">Contraseña</label>
            <input
              id="admin-password"
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          <button
            className="btn btn--primary btn--block"
            type="submit"
            disabled={submitting}
          >
            {submitting ? 'Ingresando…' : 'Ingresar'}
          </button>
        </form>
      </div>
    </div>
  );
}

import { useAuth } from '../../context/AuthContext';
import { Loader } from '../Loader/Loader';
import AdminLogin from './AdminLogin';

// Mientras se resuelve la sesión muestra el Loader; sin sesión muestra el login;
// con sesión, renderiza el contenido protegido.
export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <Loader />;
  if (!user) return <AdminLogin />;
  return children;
}

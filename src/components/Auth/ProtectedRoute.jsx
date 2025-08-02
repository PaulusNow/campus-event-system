import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const ProtectedRoute = ({ role }) => {
  const { user } = useAuth();

  // Jika tidak ada user (belum login)
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Jika ada role requirement dan user role tidak sesuai
  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  // Jika semua kondisi terpenuhi
  return <Outlet />;
};

export default ProtectedRoute;
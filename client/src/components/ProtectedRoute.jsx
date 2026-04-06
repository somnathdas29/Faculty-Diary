import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

const ProtectedRoute = ({ allowedRoles }) => {
  const { isAuthenticated, user, isLoading } = useAuthStore();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen mesh-bg">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-primary"></div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles) {
    const role = user.role || 'faculty';
    if (!allowedRoles.includes(role)) {
      return <Navigate to={role === 'admin' ? '/admin/dashboard' : '/dashboard'} replace />;
    }
  }

  return <Outlet />;
};

export default ProtectedRoute;

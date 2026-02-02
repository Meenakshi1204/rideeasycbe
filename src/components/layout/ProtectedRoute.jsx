import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const ProtectedRoute = ({ allowedRoles }) => {
    const { user, loading } = useAuth();

    if (loading) return <div className="flex items-center justify-center p-8">Loading...</div>;

    console.log('ProtectedRoute: User:', user);
    console.log('ProtectedRoute: AllowedRoles:', allowedRoles);

    if (!user) {
        console.log('ProtectedRoute: No user, redirecting to login');
        return <Navigate to="/login" replace />;
    }

    // Default to 'rider' if no role is present, consistent with Navbar and AuthContext fallback
    const userRole = user.role || 'rider';

    if (allowedRoles && !allowedRoles.includes(userRole)) {
        console.log(`ProtectedRoute: User role ${userRole} not authorized. Allowed: ${allowedRoles}`);
        return <Navigate to="/" replace />; // Or unauthorized page
    }

    return <Outlet />;
};

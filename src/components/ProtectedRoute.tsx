import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../AuthContext';

export function ProtectedRoute({ allowedRole }: { allowedRole: 'user' | 'admin' }) {
    const { role, isChecking } = useAuth();

    if (isChecking) {
        return <h2>Проверка пользователя...</h2>;
    }

    if (role !== allowedRole) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}
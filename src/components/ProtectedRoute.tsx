import { Navigate, Outlet } from 'react-router';

export function ProtectedRoute({ isAuth, isChecking }: { isAuth: boolean; isChecking: boolean }) {
    if (isChecking) {
        return <h2>is checking user</h2>;
    }

    if (!isAuth) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}
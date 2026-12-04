import './App.css';
import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';
import type { UserRole } from './types';
import { TestPage } from './pages/TestPage';
import { TestsPage } from './pages/TestsPage';
import { ProfilePage } from './pages/ProfilePage';
import { ResultPage } from './pages/ResultPage';
import { LoginPage } from './pages/LoginPage';
import { AppLayout } from './components/AppLayout';
import { AdminLayout } from './components/AdminLayout';
import { AdminMainPage, AdminTestsPage, AdminUsersPage } from './pages/AdminPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProtectedRoute } from './components/ProtectedRoute';

export function App() {
    const [role, setRole] = useState<UserRole | null>(() => {
        const saved = localStorage.getItem('role');
        return saved === 'admin' || saved === 'user' ? saved : null;
    });

    function login(newRole: UserRole, remember: boolean) {
        setRole(newRole);
        if (remember) {
            localStorage.setItem('role', newRole);
        }
    }

    function logout() {
        setRole(null);
        localStorage.removeItem('role');
    }

    const isAuth = role !== null;
    const isChecking = false;

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<LoginPage onLogin={login} />} />

                <Route path="/" element={<AppLayout />}>
                    <Route
                        element={
                            <ProtectedRoute
                                isAuth={isAuth}
                                isChecking={isChecking}
                            />
                        }
                    >
                        <Route index element={<TestsPage />} />
                        <Route path="tests" element={<TestsPage />} />
                        <Route path="tests/:testId" element={<TestPage />} />
                        <Route path="stats" element={<h3>Статистика</h3>} />
                        <Route path="profile" element={<ProfilePage />} />
                        <Route path="result" element={<ResultPage />} />
                    </Route>
                </Route>

                <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<AdminMainPage />} />
                    <Route path="tests" element={<AdminTestsPage />} />
                    <Route path="users" element={<AdminUsersPage />} />
                </Route>

                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </BrowserRouter>
    );
}
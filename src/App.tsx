import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { TestPage } from './pages/TestPage';
import { TestsPage } from './pages/TestsPage';
import { ProfilePage } from './pages/ProfilePage';
import { AppLayout } from './components/AppLayout';
import { LoginPage } from './pages/LoginPage';
import { ProtectedRoute } from './components/ProtectedRoute';
import { TestRunPage } from "./pages/TestRunPage";

export function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="tests/:testId" element={<TestRunPage />} />
                <Route path="/" element={<AppLayout />}>
                    <Route element={<ProtectedRoute allowedRole="user" />}>
                        <Route index element={<Navigate to="/tests" replace />} />
                        <Route path="tests" element={<TestsPage />} />
                        <Route path="tests/:testId" element={<TestPage />} />
                        <Route path="stats" element={<h3>Статистика</h3>} />
                        <Route path="profile" element={<ProfilePage />} />
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
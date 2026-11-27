import './App.css';
import { BrowserRouter, Route, Routes, Link } from 'react-router';
import { TestPage } from './pages/TestPage';
import { TestsPage } from './pages/TestsPage';
import { ProfilePage } from './pages/ProfilePage';
import { AppLayout } from './components/AppLayout';
import { AdminLayout } from './components/AdminLayout';
import { AdminMainPage, AdminTestsPage, AdminUsersPage } from './pages/AdminPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
    return (
        <BrowserRouter>
            <Link to="/app">Главная страница</Link>
            <Routes>
                <Route path="/app" element={<AppLayout />}>
                    <Route path="tests" element={<TestsPage />} />
                    <Route path="tests/:testId" element={<TestPage />} />
                    <Route path="stats" element={<h2>Statistics</h2>} />
                    <Route path="profile" element={<ProfilePage />} />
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

export default App;
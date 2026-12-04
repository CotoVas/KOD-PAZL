import { BrowserRouter, Route, Routes } from 'react-router';
import { createContext, useState } from 'react';
import { TestPage } from './pages/TestPage';
import { TestsPage } from './pages/TestsPage';
import { ProfilePage } from './pages/ProfilePage';
import { AppLayout } from './components/AppLayout';
import { LoginPage } from './pages/LoginPage';
import { ProtectedRoute } from './components/ProtectedRoute';

export const UsernameContext = createContext('user');

export function App() {
    const [username, setUsername] = useState('user');
    const isAuth = true;
    const isChecking = false;
    console.log('username', username);

    return (
        <UsernameContext value={username}>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<AppLayout />}>
                        <Route
                            path="/login"
                            element={<LoginPage setUsername={setUsername} />}
                        />

                        <Route
                            element={
                                <ProtectedRoute
                                    isAuth={isAuth}
                                    isChecking={isChecking}
                                />
                            }
                        >
                            <Route path="tests" element={<TestsPage />} />
                            <Route
                                path="tests/:testId"
                                element={<TestPage />}
                            />
                            <Route path="stats" element={<h3>Статистика</h3>} />
                            <Route path="profile" element={<ProfilePage />} />
                        </Route>
                    </Route>
                </Routes>
            </BrowserRouter>
        </UsernameContext>
    );
}
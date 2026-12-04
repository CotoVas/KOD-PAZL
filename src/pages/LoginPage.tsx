import { useState } from 'react';
import { useNavigate } from 'react-router';
import type { UserRole } from '../types';

export function LoginPage({ onLogin }: { onLogin: (role: UserRole, remember: boolean) => void }) {
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        if (login === 'admin' && password === 'admin') {
            onLogin('admin', remember);
            navigate('/admin');
        } else if (login === 'user' && password === 'user') {
            onLogin('user', remember);
            navigate('/');
        } else {
            setError('Неверный логин или пароль');
        }
    }

    return (
        <section>
            <h2>Добро пожаловать!</h2>
            <form onSubmit={handleSubmit}>
                <label htmlFor="">
                    Логин
                    <input
                        type="text"
                        value={login}
                        onChange={(e) => setLogin(e.target.value)}
                    />
                </label>
                <br />

                <label htmlFor="">
                    Пароль
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </label>
                <br />

                <label htmlFor="">
                    <input
                        type="checkbox"
                        checked={remember}
                        onChange={(e) => setRemember(e.target.checked)}
                    />
                    Запомнить меня
                </label>
                <br />

                {error && <p style={{ color: 'red' }}>{error}</p>}

                <button type="submit">Войти</button>
            </form>
        </section>
    );
}
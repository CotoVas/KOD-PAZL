import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../AuthContext';

export function LoginPage() {
    const { login } = useAuth();
    const [userLogin, setUserLogin] = useState('');
    const [remember, setRemember] = useState(false);
    const navigate = useNavigate();

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (userLogin === 'admin') {
            login('admin', remember);
            navigate('/admin');
        } else if (userLogin === 'user') {
            login('user', remember);
            navigate('/');
        }
    }
    return (
        <section>
            <h2>Добро пожаловать!</h2>
            <form onSubmit={handleSubmit}>
                <label>
                    Логин
                    <input
                        onChange={(e) => setUserLogin(e.target.value)}
                        type="text"
                    />
                </label>
                <br />
                <label>
                    Пароль
                    <input type="password" />
                </label>
                <br />
                <label>
                    <input
                        type="checkbox"
                        checked={remember}
                        onChange={(e) => setRemember(e.target.checked)}
                    />
                    Запомнить меня
                </label>
                <br />
                <button type="submit">Войти</button>
            </form>
        </section>
    );
}
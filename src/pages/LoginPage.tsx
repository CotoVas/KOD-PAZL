import { useState } from 'react';

export function LoginPage({ setUsername }) {
    const [userLogin, setUserLogin] = useState('');

    function handleSubmit(e) {
        e.preventDefault();
        setUsername(userLogin);
    }

    return (
        <section>
            <h2>Добро пожаловать!</h2>
            <form>
                <label htmlFor="">
                    Логин
                    <input
                        onChange={(e) => setUserLogin(e.target.value)}
                        type="text"
                    />
                </label>
                <br />
                <label htmlFor="">
                    Пароль
                    <input type="password" />
                </label>
                <br />
                <label htmlFor="">
                    <input type="checkbox" />
                    Запомнить меня
                </label>
                <br />
                <button onClick={handleSubmit}>Войти</button>
            </form>
        </section>
    );
}
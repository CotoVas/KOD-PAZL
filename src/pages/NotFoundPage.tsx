import { Link } from 'react-router';

export function NotFoundPage() {
    return (
        <div style={{ textAlign: 'center', padding: '50px' }}>
            <h1>EROR 404</h1>
            <p>Такой страницы нет</p>
            <Link to="/app/tests">🔙 Назад на главную</Link>
        </div>
    );
}
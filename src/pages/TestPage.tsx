import { Link, useParams } from 'react-router';

export function TestPage() {
    const { testId } = useParams();

    return (
        <section>
            <Link to="/app/tests" style={{ display: 'inline-block', marginBottom: '20px', color: '#666' }}>
                🔙 Назад к списку
            </Link>
            
            <h2>Тестирование #{testId}</h2>
            <p>Длинное описание дадададададададададададададададададададада </p>
            <p>Здесь будут вопросы теста...</p>
        </section>
    );
}
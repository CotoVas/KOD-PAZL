import { Link, useNavigate, useParams } from 'react-router';
import { Arrow } from '../icons/Arrow';

export function TestPage() {
  const params = useParams();
  const navigate = useNavigate();

  function handleTestFinish() {
    navigate('/result', { replace: true });
  }

  return (
    <section>
      <h2>
        <Link to="/tests">
          <Arrow />{' '}
        </Link>{' '}
        Тестирование №{params.testId}
      </h2>
      <p>Описание тестирования длинный текст</p>

      <button onClick={handleTestFinish}>Завершить</button>
    </section>
  );
}
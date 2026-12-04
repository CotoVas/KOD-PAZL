import { Link } from 'react-router';
import { Arrow } from '../icons/Arrow';

export function ResultPage() {
  return (
    <section>
      <h2>
        <Link to="/tests">
          {' '}
          <Arrow />{' '}
        </Link>{' '}
        Тестирование 🐈‍⬛
      </h2>
      <article>
        <h3>Баллы последней попытки</h3>
        <div>6/10</div>
      </article>
    </section>
  );
}
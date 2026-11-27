import { Link } from 'react-router';

export function TestsPage() {
    const tests = [
        { id: 1, name: 'JavaScript' },
        { id: 2, name: 'Python' },
        { id: 3, name: 'Java' },
        { id: 4, name: 'C#' },
        { id: 5, name: 'Go' },
        { id: 6, name: 'Rust' },
    ];

    return (
        <section>
            <h2>TestsPage</h2>
            <ul>
                {tests.map((t) => (
                    <li>
                        <Link to={`${t.id}`}>{t.name}</Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
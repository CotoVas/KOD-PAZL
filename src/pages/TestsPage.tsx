import styled from '@emotion/styled';
import { tests } from '../data/tests';
import { TestCard } from '../components/TestCard';

const Grid = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;

    @media (max-width: 768px) {
        grid-template-columns: 1fr;
    }
`;

export function TestsPage() {
    return (
        <section>
            <h2>Каталог тестирований</h2>
            <Grid>
                {tests.map((test) => (
                    <TestCard key={test.id} test={test} />
                ))}
            </Grid>
        </section>
    );
}
import { Link } from 'react-router';
import styled from '@emotion/styled';
import type { TestItem } from '../types';

const Card = styled.article`
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 20px;
    border: 1px solid #e9ecef;
    border-radius: 12px;
    background-color: #ffffff;
`;

const Title = styled.h3`
    margin: 0;
`;

const Description = styled.p`
    margin: 0;
    color: #666;
`;

const Tags = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`;

const Tag = styled.span`
    padding: 4px 10px;
    border-radius: 20px;
    background-color: #eef4ff;
    font-size: 12px;
`;

const Score = styled.div`
    padding: 6px 12px;
    border-radius: 8px;
    background-color: #e6f9ee;
    color: #1a7f4b;
    font-weight: bold;
`;

const Footer = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: auto;
`;

const Button = styled(Link)`
    padding: 10px 16px;
    border-radius: 8px;
    background-color: #0e73f6;
    color: #ffffff;
    text-decoration: none;
`;

const Done = styled.span`
    color: #1a7f4b;
    font-weight: bold;
`;

export function TestCard({ test }: { test: TestItem }) {
    const deadline = new Date(test.deadline).toLocaleDateString('ru-RU');

    return (
        <Card>
            <Title>{test.title}</Title>
            <Description>{test.description}</Description>

            <Tags>
                <Tag>{test.organization}</Tag>
                <Tag>{test.direction}</Tag>
                <Tag>{test.course} курс</Tag>
                {test.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                ))}
            </Tags>

            <Description>
                Дедлайн: {deadline} · {test.duration} мин
            </Description>

            {test.score !== undefined && <Score>Результат: {test.score}/10</Score>}

            <Footer>
                {test.status === 'available' && <Button to={`/tests/${test.id}`}>Пройти</Button>}
                {test.status === 'retry' && <Button to={`/tests/${test.id}`}>Пройти заново</Button>}
                {test.status === 'completed' && <Done>Выполнено</Done>}
            </Footer>
        </Card>
    );
}
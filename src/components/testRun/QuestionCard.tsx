import styled from "@emotion/styled";
import type { Question } from "../../types";

const Card = styled.div`
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  padding: 16px;
  background: #fff;
  display: flex;
  flex-direction: column;
  gap: 8px;

  @media (max-width: 768px) {
    padding: 12px;
  }
`;

const Meta = styled.div`
  display: flex;
  gap: 12px;
  font-size: 13px;
  color: #888;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 18px;
`;

const Desc = styled.p`
  margin: 0;
  color: #555;
`;

export function QuestionCard({ question, number }: { question: Question; number: number }) {
  return (
    <Card>
      <Meta>
        <span>Вопрос {number}</span>
        <span>{question.type === "single" ? "Один ответ" : "Несколько ответов"}</span>
        <span>{question.points} балл(а)</span>
      </Meta>
      <Title>{question.title}</Title>
      {question.description ? <Desc>{question.description}</Desc> : null}
    </Card>
  );
}
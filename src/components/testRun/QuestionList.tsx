import styled from "@emotion/styled";
import type { Question } from "../../types";
import { QuestionCard } from "./QuestionCard";

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export function QuestionList({ questions }: { questions: Question[] }) {
  return (
    <List>
      {questions.map((q, i) => (
        <QuestionCard key={q.id} question={q} number={i + 1} />
      ))}
    </List>
  );
}
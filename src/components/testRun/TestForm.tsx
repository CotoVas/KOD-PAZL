import styled from "@emotion/styled";
import type { TestItem, Question } from "../../types";
import { TestHeader } from "./TestHeader";
import { QuestionList } from "./QuestionList";

const Wrapper = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 24px 16px;
`;

export function TestForm({ test, questions }: { test: TestItem; questions: Question[] }) {
  return (
    <Wrapper>
      <TestHeader test={test} />
      <QuestionList questions={questions} />
    </Wrapper>
  );
}
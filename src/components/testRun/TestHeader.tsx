import { Link } from "react-router";
import styled from "@emotion/styled";
import type { TestItem } from "../../types";

const Wrapper = styled.header`
  margin-bottom: 24px;
`;

const Back = styled(Link)`
  color: #0e73f6;
  text-decoration: none;
  font-size: 14px;
  display: inline-block;
  margin-bottom: 12px;

  &:hover {
    text-decoration: underline;
  }
`;

const Title = styled.h1`
  font-size: 24px;
  margin: 0 0 8px 0;
`;

const Description = styled.p`
  color: #666;
  margin: 0;
`;

export function TestHeader({ test }: { test: TestItem }) {
  return (
    <Wrapper>
      <Back to="/tests">← Назад к списку</Back>
      <Title>{test.title}</Title>
      <Description>{test.description}</Description>
    </Wrapper>
  );
}
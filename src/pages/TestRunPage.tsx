import { useParams } from "react-router";
import { tests } from "../data/tests";
import { questionsByTest } from "../data/testRun";
import { TestForm } from "../components/testRun/TestForm";

export function TestRunPage() {
  const { testId } = useParams();
  const test = tests.find((t) => t.id === Number(testId));

  if (!test) {
    return <p>Тест не найден</p>;
  }

  const questions = questionsByTest[test.id] ?? [];

  return <TestForm test={test} questions={questions} />;
}
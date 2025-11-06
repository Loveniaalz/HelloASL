'use server'

import { readQuizFiveResult, writeQuizFiveResult } from '../utils/quizFiveOperation';

export async function submitQuiz(formData: FormData) {
  const answer = formData.get('selectedOption') as string;
  const correctAnswer = "P";

  let result;
  if (answer.toLowerCase() === correctAnswer.toLowerCase()) {
    result = 2; // Correct answer
  } else {
    result = 1; // Wrong answer
  }

  await writeQuizFiveResult(result);
  return result;
}

export async function getQuizFiveStatus() {
  const { result } = await readQuizFiveResult();
  return result;
}


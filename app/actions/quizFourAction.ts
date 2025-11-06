'use server'

import { readQuizFourResult, writeQuizFourResult } from '../utils/quizFourOperation';

export async function submitQuiz(formData: FormData) {
  const answer = formData.get('answer') as string;
  const correctAnswer = "tough";

  let result;
  if (answer.toLowerCase() === correctAnswer.toLowerCase()) {
    result = 2; // Correct answer
  } else {
    result = 1; // Wrong answer
  }

  await writeQuizFourResult(result);
  return result;
}

export async function getQuizFourStatus() {
  const { result } = await readQuizFourResult();
  return result;
}


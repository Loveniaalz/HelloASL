'use server'

import { readQuizTwoResult, writeQuizTwoResult } from '../utils/quizTwoOperation';

export async function submitQuiz(formData: FormData) {
  const answer = formData.get('answer') as string;
  const correctAnswer = "learn";

  let result;
  if (answer.toLowerCase() === correctAnswer.toLowerCase()) {
    result = 2; // Correct answer
  } else {
    result = 1; // Wrong answer
  }

  await writeQuizTwoResult(result);
  return result;
}

export async function getQuizTwoStatus() {
  const { result } = await readQuizTwoResult();
  return result;
}


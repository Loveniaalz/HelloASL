'use server'

import { readQuizOneResult, writeQuizOneResult } from '../utils/quizOneOperation';

export async function submitQuiz(formData: FormData) {
  const answer = formData.get('answer') as string;
  const correctAnswer = "C";

  let result;
  if (answer.toLowerCase() === correctAnswer.toLowerCase()) {
    result = 2; // Correct answer
  } else {
    result = 1; // Wrong answer
  }

  await writeQuizOneResult(result);
  return result;
}

export async function getQuizOneStatus() {
  const { result } = await readQuizOneResult();
  return result;
}


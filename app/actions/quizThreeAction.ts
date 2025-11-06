'use server'

import { readQuizThreeResult, writeQuizThreeResult } from '../utils/quizThreeOperation';

export async function submitQuiz(formData: FormData) {
  const answer = formData.get('selectedOption') as string;
  const correctAnswer = "F";

  let result;
  if (answer.toLowerCase() === correctAnswer.toLowerCase()) {
    result = 2; // Correct answer
  } else {
    result = 1; // Wrong answer
  }

  await writeQuizThreeResult(result);
  return result;
}

export async function getQuizThreeStatus() {
  const { result } = await readQuizThreeResult();
  return result;
}


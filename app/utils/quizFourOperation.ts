import fs from 'fs/promises';
import path from 'path';

const filePath = path.join(process.cwd(),'public','data','quiz-4-answer.json');

export async function readQuizFourResult() { //change it
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return { result: 0 };
  }
}

export async function writeQuizFourResult(result: number) {
  const data = JSON.stringify({ result });
  await fs.writeFile(filePath, data, 'utf8');
}


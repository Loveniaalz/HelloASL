import fs from 'fs/promises';
import path from 'path';

const filePath = path.join(process.cwd(),'public','data','quiz-3-answer.json');

export async function readQuizThreeResult() {
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return { result: 0 };
  }
}

export async function writeQuizThreeResult(result: number) {
  const data = JSON.stringify({ result });
  await fs.writeFile(filePath, data, 'utf8');
}


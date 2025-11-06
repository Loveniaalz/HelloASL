'use server'

import fs from 'fs/promises'
import path from 'path'

export async function resetQuizProgress() {
  const quizFiles = ['quiz-1-answer.json', 'quiz-2-answer.json', 'quiz-3-answer.json', 'quiz-4-answer.json', 'quiz-5-answer.json']
  
  for (const file of quizFiles) {
    const filePath = path.join(process.cwd(), 'public', 'data', file)
    try {
      await fs.unlink(filePath)
    } catch (error) {
      console.error(`Failed to delete ${file}:`, error)
    }
  }

  return { success: true }
}


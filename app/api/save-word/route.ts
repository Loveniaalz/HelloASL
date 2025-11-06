import { NextResponse } from 'next/server'
import fs from 'fs/promises'
import path from 'path'

export async function POST(request: Request) {
  const { word } = await request.json()

  try {
    const filePath = path.join(process.cwd(), 'public', 'saved-words.json')
    let savedWords = []

    try {
      const fileContent = await fs.readFile(filePath, 'utf-8')
      savedWords = JSON.parse(fileContent)
    } catch (error) {
      // File doesn't exist or is empty, start with an empty array
    }

    const newWord = {
      id: Date.now(),
      word: word
    }

    savedWords.push(newWord)

    await fs.writeFile(filePath, JSON.stringify(savedWords, null, 2))

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error saving word:', error)
    return NextResponse.json({ success: false }, { status: 500 })
  }
}


import { NextResponse } from 'next/server'
import fs from 'fs/promises'
import path from 'path'

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), 'public', 'saved-words.json')
    let words = []

    try {
      const fileContent = await fs.readFile(filePath, 'utf-8')
      words = JSON.parse(fileContent)
    } catch (error) {
      console.error('Error reading saved-words.json:', error)
      // If the file doesn't exist or is empty, return an empty array
      return NextResponse.json([])
    }

    return NextResponse.json(words)
  } catch (error) {
    console.error('Error getting words:', error)
    return NextResponse.json({ error: 'Failed to get words' }, { status: 500 })
  }
}


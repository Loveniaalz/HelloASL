import { NextResponse } from 'next/server'
import fs from 'fs/promises'
import path from 'path'

export async function PUT(request: Request) {
  try {
    const { id, word } = await request.json()
    const filePath = path.join(process.cwd(), 'public', 'saved-words.json')
    const fileContent = await fs.readFile(filePath, 'utf-8')
    const words = JSON.parse(fileContent)
    const updatedWords = words.map((w: { id: number, word: string }) => 
      w.id === id ? { ...w, word } : w
    )
    await fs.writeFile(filePath, JSON.stringify(updatedWords, null, 2))
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error updating word:', error)
    return NextResponse.json({ error: 'Failed to update word' }, { status: 500 })
  }
}


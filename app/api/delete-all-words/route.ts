import { NextResponse } from 'next/server'
import fs from 'fs/promises'
import path from 'path'

export async function DELETE() {
  try {
    const filePath = path.join(process.cwd(), 'public', 'saved-words.json')
    await fs.writeFile(filePath, JSON.stringify([], null, 2))
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting all words:', error)
    return NextResponse.json({ error: 'Failed to delete all words' }, { status: 500 })
  }
}


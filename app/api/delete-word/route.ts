import { NextResponse } from 'next/server'
import fs from 'fs/promises'
import path from 'path'

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json()
    const filePath = path.join(process.cwd(), 'public', 'saved-words.json')
    const fileContent = await fs.readFile(filePath, 'utf-8')
    const words = JSON.parse(fileContent)
    const updatedWords = words.filter((w: { id: number }) => w.id !== id)
    await fs.writeFile(filePath, JSON.stringify(updatedWords, null, 2))
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting word:', error)
    return NextResponse.json({ error: 'Failed to delete word' }, { status: 500 })
  }
}


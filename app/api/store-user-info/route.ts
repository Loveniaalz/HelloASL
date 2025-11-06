import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function POST(req: NextRequest) {
  try {
    const userInfo = await req.json()
    const filePath = path.join(process.cwd(), 'public', 'data', 'profile.json')

    fs.writeFileSync(filePath, JSON.stringify(userInfo, null, 2))

    return NextResponse.json({ message: 'User information stored successfully' }, { status: 200 })
  } catch (error) {
    console.error('Error storing user information:', error)
    return NextResponse.json({ error: 'Failed to store user information' }, { status: 500 })
  }
}


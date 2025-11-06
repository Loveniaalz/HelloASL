'use server'

import fs from 'fs/promises'
import path from 'path'
import { Profile } from '@/types/profile'

const dataFilePath = path.join(process.cwd(),'public', 'data', 'profile.json')

export async function getProfile(): Promise<Profile> {
  const data = await fs.readFile(dataFilePath, 'utf8')
  return JSON.parse(data)
}

export async function updateProfile(profile: Profile): Promise<void> {
  await fs.writeFile(dataFilePath, JSON.stringify(profile, null, 2))
}


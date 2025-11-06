'use client'

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import Link from 'next/link'

interface SavedWord {
  id: number
  word: string
}

export default function SavedWords() {
  const [words, setWords] = useState<SavedWord[]>([])
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editedWord, setEditedWord] = useState('')
  const { toast } = useToast()

  useEffect(() => {
    fetchWords()
  }, [])

  const fetchWords = async () => {
    try {
      const response = await fetch('/api/get-words')
      if (response.ok) {
        const data = await response.json()
        setWords(data)
      } else {
        throw new Error('Failed to fetch words')
      }
    } catch (error) {
      console.error('Error fetching words:', error)
      toast({
        title: "Error",
        description: "Failed to fetch saved words. Please try again.",
        variant: "destructive",
        duration: 3000,
      })
    }
  }

  const handleEdit = (id: number, word: string) => {
    setEditingId(id)
    setEditedWord(word)
  }

  const handleSave = async (id: number) => {
    const response = await fetch('/api/update-word', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id, word: editedWord }),
    })

    if (response.ok) {
      setEditingId(null)
      fetchWords()
      toast({
        title: "Word updated",
        description: "Your word has been updated successfully!",
        duration: 3000,
      })
    } else {
      toast({
        title: "Error",
        description: "Failed to update word. Please try again.",
        variant: "destructive",
        duration: 3000,
      })
    }
  }

  const handleDelete = async (id: number) => {
    const response = await fetch('/api/delete-word', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id }),
    })

    if (response.ok) {
      fetchWords()
      toast({
        title: "Word deleted",
        description: "Your word has been deleted successfully!",
        duration: 3000,
      })
    } else {
      toast({
        title: "Error",
        description: "Failed to delete word. Please try again.",
        variant: "destructive",
        duration: 3000,
      })
    }
  }

  const handleDeleteAll = async () => {
    const response = await fetch('/api/delete-all-words', {
      method: 'DELETE',
    })

    if (response.ok) {
      setWords([])
      toast({
        title: "All words deleted",
        description: "All your saved words have been deleted successfully!",
        duration: 3000,
      })
    } else {
      toast({
        title: "Error",
        description: "Failed to delete all words. Please try again.",
        variant: "destructive",
        duration: 3000,
      })
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6"><b>Word Bank</b> Saved Words</h1>
        <Link href="/wordbank" className="text-blue-500 hover:underline mb-4 inline-block">
            Back to Keyboard
        </Link>
        <div className="space-y-4">
            {words.map((word) => (
            <div key={word.id} className="flex items-center space-x-2">
                {editingId === word.id ? (
                <Input
                    value={editedWord}
                    onChange={(e) => setEditedWord(e.target.value)}
                    className="flex-grow"
                />
                ) : (
                <span className="flex-grow text-xl">{word.word}</span>
                )}
                {editingId === word.id ? (
                <Button onClick={() => handleSave(word.id)}>Save</Button>
                ) : (
                <Button onClick={() => handleEdit(word.id, word.word)} className='bg-black/40'>Edit</Button>
                )}
                <Button variant="destructive" onClick={() => handleDelete(word.id)} className='bg-black/90'>Delete</Button>
            </div>
            ))}
        </div>
        <div className='flex justify-center'>
            {words.length > 0 && (
            <Button variant="destructive" onClick={handleDeleteAll} className="mt-8 bg-black/60">
                Delete All Words
            </Button>
            )}
        </div>
    </div>

  )
}


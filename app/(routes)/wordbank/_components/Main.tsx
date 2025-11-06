'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

interface Key {
  id: string
  image: string
  alt: string
  span?: number
}

const keyboardLayout: Key[][] = [
  [
    { id: 'q', image: '/letters/Q.png', alt: 'Q' },
    { id: 'w', image: '/letters/W.png', alt: 'W' },
    { id: 'e', image: '/letters/E.png', alt: 'E' },
    { id: 'r', image: '/letters/R.png', alt: 'R' },
    { id: 't', image: '/letters/T.png', alt: 'T' },
    { id: 'y', image: '/letters/Y.png', alt: 'Y' },
    { id: 'u', image: '/letters/U.png', alt: 'U' },
    { id: 'i', image: '/letters/I.png', alt: 'I' },
    { id: 'o', image: '/letters/O.png', alt: 'O' },
    { id: 'p', image: '/letters/P.png', alt: 'P' },
  ],
  [
    { id: 'a', image: '/letters/A.png', alt: 'A', span: 1 },
    { id: 's', image: '/letters/S.png', alt: 'S' },
    { id: 'd', image: '/letters/D.png', alt: 'D' },
    { id: 'f', image: '/letters/F.png', alt: 'F' },
    { id: 'g', image: '/letters/G.png', alt: 'G' },
    { id: 'h', image: '/letters/H.png', alt: 'H' },
    { id: 'j', image: '/letters/J.png', alt: 'J' },
    { id: 'k', image: '/letters/K.png', alt: 'K' },
    { id: 'l', image: '/letters/L.png', alt: 'L', span: 1 },
  ],
  [
    { id: 'z', image: '/letters/Z.png', alt: 'Z', span: 2 },
    { id: 'x', image: '/letters/X.png', alt: 'X' },
    { id: 'c', image: '/letters/C.png', alt: 'C' },
    { id: 'v', image: '/letters/V.png', alt: 'V' },
    { id: 'b', image: '/letters/B.png', alt: 'B' },
    { id: 'n', image: '/letters/N.png', alt: 'N' },
    { id: 'm', image: '/letters/M.png', alt: 'M', span: 2 },
  ],
]


export default function ImageKeyboard() {
  const [stackedKeys, setStackedKeys] = useState<Key[]>([])
  const { toast } = useToast()

  const handleKeyClick = (key: Key) => {
    if (key.id !== 'spacer-left' && key.id !== 'spacer-right' && key.id !== 'spacer-left-2' && key.id !== 'spacer-right-2') {
      setStackedKeys(prevKeys => {
        if (prevKeys.length < 10) {
          const newKeys = [...prevKeys, key]
          if (newKeys.length === 10) {
            toast({
              title: "Maximum letters reached",
              description: "You've reached the maximum of 10 letters.",
              duration: 3000,
            })
          }
          return newKeys
        }
        return prevKeys
      })
    }
  }

  const handleBackspace = () => {
    setStackedKeys(prevKeys => prevKeys.slice(0, -1))
  }

  const handleKeyPress = (event: KeyboardEvent) => {
    if (event.key === 'Backspace') {
      handleBackspace()
    } else {
      const pressedKey = event.key.toLowerCase()
      const foundKey = keyboardLayout.flat().find(key => key.id === pressedKey)
      if (foundKey) {
        handleKeyClick(foundKey)
      }
    }
  }

  const handleSave = async () => {
    const word = stackedKeys.map(key => key.id).join('')
    const response = await fetch('/api/save-word', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ word }),
    })

    if (response.ok) {
      toast({
        title: "Word saved",
        description: "Your word has been saved successfully!",
        duration: 3000,
      })
      setStackedKeys([]) // Clear the stacked keys after saving
    } else {
      toast({
        title: "Error",
        description: "Failed to save word. Please try again.",
        variant: "destructive",
        duration: 3000,
      })
    }
  }

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress)
    return () => {
      window.removeEventListener('keydown', handleKeyPress)
    }
  }, [])

  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      <div className="mb-8 h-64 w-full flex flex-col items-center justify-center bg-gray-100 rounded-lg overflow-hidden">
        <div className="flex space-x-2 mb-4">
          {stackedKeys.length > 0 ? (
            stackedKeys.map((key, index) => (
              <div key={index} className="relative">
                <Image
                  src={key.image}
                  alt={key.alt}
                  width={64}
                  height={64}
                  className="rounded-lg shadow-md"
                />
                <span className="absolute bottom-0 right-0 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {index + 1}
                </span>
              </div>
            ))
          ) : (
            <p className="text-gray-700">Click a key or press a letter on your keyboard</p>
          )}
        </div>
        <Button onClick={handleSave} disabled={stackedKeys.length === 0}>
          Save Word
        </Button>
      </div>
      <div className="grid gap-2">
        {keyboardLayout.map((row, rowIndex) => (
          <div key={rowIndex} className="flex justify-center gap-2">
            {row.map((key) => (
              <div key={key.id} className="flex flex-col items-center">
                <button
                  onClick={() => handleKeyClick(key)}
                  className={`w-16 h-16 ${key.span ? `w-${key.span * 16}` : ''} focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg`}
                >
                  <Image
                    src={key.image}
                    alt={key.alt}
                    width={64}
                    height={64}
                    className="rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                  />
                </button>
                {key.id !== 'spacer-left' && key.id !== 'spacer-right' && key.id !== 'spacer-left-2' && key.id !== 'spacer-right-2' && (
                  <span className="mt-1 text-sm font-semibold">{key.id.toUpperCase()}</span>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}


'use client'

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { submitQuiz } from "../../../../actions/quizThreeAction"
import { useRouter } from 'next/navigation'

export default function Games() {
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [status, setStatus] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter();

  // Define the image files array with corresponding letter values
  const imageOptions = [
    { file: 'B.png', value: 'B' },
    { file: 'F.png', value: 'F' },
    { file: 'M.png', value: 'M' },
    { file: 'W.png', value: 'W' },
    { file: 'Y.png', value: 'Y' }
  ]

  const handleSubmit = async () => {
    if (selectedOption !== null) {
      setIsSubmitting(true)
      const formData = new FormData()
      formData.append('selectedOption', selectedOption)
      const result = await submitQuiz(formData)
      setStatus(result)
      setIsSubmitting(false)
    }

    setTimeout(() => {
      router.push('/exercise');
    }, 100);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <h1 className="text-3xl font-bold text-center">
            Select one image that represents the Letter "F"!
          </h1>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {imageOptions.map((option, index) => (
              <button
                key={index}
                onClick={() => setSelectedOption(option.value)}
                className={`aspect-square bg-muted flex items-center justify-center border-2 transition-all ${
                  selectedOption === option.value 
                    ? 'border-primary ring-2 ring-primary ring-offset-2' 
                    : 'border-transparent hover:border-primary/50'
                }`}
                aria-label={`Image option ${option.value}`}
                aria-pressed={selectedOption === option.value}
              >
                <Image
                  src={`/letters/${option.file}`}
                  alt={`Option ${option.value}`}
                  width={200}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

          <div className="flex flex-col items-center space-y-4">
            <Button
              size="lg"
              disabled={selectedOption === null || isSubmitting}
              className="px-8 py-6 text-lg font-semibold"
              onClick={handleSubmit}
            >
              {isSubmitting ? 'Submitting...' : 'SUBMIT'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}


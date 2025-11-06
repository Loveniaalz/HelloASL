'use client'

import React, { useState } from 'react'
import Image from "next/image"
import { Button } from '@/components/ui/button'
import { submitQuiz } from '../../../../actions/quizOneAction'
import { useRouter } from 'next/navigation'

function Games() {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [status, setStatus] = useState(0); // 0: not started, 1: wrong, 2: correct
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!selectedAnswer) return;

    setIsSubmitting(true);
    const formData = new FormData();
    formData.append('answer', selectedAnswer);
    const result = await submitQuiz(formData);
    setStatus(result);
    setIsSubmitting(false);

    setTimeout(() => {
      router.push('/exercise');
    }, 100);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
        <form onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-2 gap-6 items-center p-6 md:p-8">
            <div className="aspect-square bg-muted flex items-center justify-center">
              <Image
                src="/letters/A.png"
                alt="Hand sign to identify"
                width={400}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="space-y-6">
              <h1 className="text-3xl font-bold">What does this hand sign mean?</h1>
              
              <div className="space-y-3">
                {[
                  { id: 'A', text: 'Letter L' },
                  { id: 'B', text: 'Letter E' },
                  { id: 'C', text: 'Letter A' },
                  { id: 'D', text: 'Letter R' },
                  { id: 'E', text: 'Letter M' },
                ].map((option) => (
                  <div
                    key={option.id}
                    className={`flex items-center space-x-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer ${
                      selectedAnswer === option.id ? 'bg-muted' : ''
                    }`}
                    onClick={() => setSelectedAnswer(option.id)}
                  >
                    <div className="font-medium">{option.id}.</div>
                    <div>{option.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="flex justify-center p-6">
            <Button
              type="submit"
              size="lg"
              className="px-8 py-6 text-lg font-semibold"
              disabled={!selectedAnswer || isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'SUBMIT'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Games;


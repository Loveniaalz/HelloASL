'use client'

import React, { useState } from 'react'
import Image from "next/image"
import { Button } from '@/components/ui/button'
import { submitQuiz } from '../../../../actions/quizTwoAction'
import { useRouter } from 'next/navigation'

export default function Games() {
  const [status, setStatus] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  // Define an array of image file names
  const imageFiles = ['L.png', 'E.png', 'A.png', 'R.png', 'N.png'];

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(event.currentTarget);
    const result = await submitQuiz(formData);
    setStatus(result);
    setIsSubmitting(false);

    setTimeout(() => {
      router.push('/exercise');
    }, 100);
  };


  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-12">Guess The Word!</h1>
      
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        {imageFiles.map((imageFile, i) => (
          <div key={i} className="aspect-square bg-muted flex items-center justify-center">
            <Image
              src={`/letters/${imageFile}`}
              alt={`Image ${i + 1}`}
              width={200}
              height={200}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      <h2 className="text-4xl font-regular text-center mb-12">What does it mean?</h2>

      <form onSubmit={handleSubmit} className="max-w-md mx-auto">
        <input 
          type="text" 
          name="answer"
          placeholder="Type your answer"
          className="w-full bg-muted/50 text-gray-700 sm:col-span-2 border text-center border-gray-300 rounded-md p-2 mb-4"
          required
        />
        <div className="flex justify-center">
          <Button
            type="submit"
            size="lg"
            className="px-8 py-6 text-lg font-semibold"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'SUBMIT'}
          </Button>
        </div>
      </form>
    </div>
  );
}


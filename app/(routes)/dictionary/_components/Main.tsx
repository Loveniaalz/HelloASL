import React from 'react'
import { LetterCard } from './LetterCard'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

function Main() {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  return (
    <div>
      <section>
        <div className="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <header className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
            <div className="text-center sm:text-left flex-grow space-y-4">
              <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl lg:text-5xl">
                <span className="block text-slate-600">ASL Letter</span>
                <span className="block text-black">Dictionary</span>
              </h2>
              <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                Explore our easy-to-follow ASL Letter Dictionary, featuring visual hand gestures for each letter of the American Sign Language alphabet.
              </p>
            </div>
            <Link href="/wordbank" passHref>
              <Button className="bg-black/90 hover:bg-slate-300 hover:border-b-slate-800 hover:text-black text-white font-bold py-6 px-8 rounded text-lg h-auto w-full sm:w-auto">
                Try also our Word Bank Feature!
              </Button>
            </Link>
          </header>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {letters.map((letter) => (
              <LetterCard key={letter} letter={letter} />
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}

export default Main


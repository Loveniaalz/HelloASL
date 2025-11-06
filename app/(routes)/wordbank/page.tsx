"use client"
import React from 'react'
import Header from './_components/Header'
import { Toaster } from "@/components/ui/toaster"
import ImageKeyboard from './_components/Main'
import Link from 'next/link'


function Dictionary() {
  return (
    <div>
        <Header></Header>
        <div className="flex flex-col items-center justify-center sticky top-0 pt-8 w-full max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">The WordBank</h1>
          <p className="text-xl text-gray-700 mb-4">Click keys or type to stack up to 10 letters</p>
          <p className="text-xl text-gray-600 mb-4">Press Backspace to delete the last letter, and use the Save button to store your word</p>
          <Link href="/wordbank/savedword" className="text-blue-500 hover:underline mb-6">
          View Saved Words
          </Link>
          <ImageKeyboard />
          <Toaster />
        </div>
    </div>
  )
}

export default Dictionary

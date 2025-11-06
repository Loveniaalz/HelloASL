import Image from 'next/image'
import React from 'react'
import { LoginLink } from '@kinde-oss/kinde-auth-nextjs'
import { Button } from '@/components/ui/button'

function Header() {
  return (
    <header className="bg-white sticky top-0 z-50">
        <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
                <div className="flex-1 md:flex md:items-center md:gap-12">
                    <a className="block text-teal-600" href="">
                        <span className="sr-only">Home</span>
                        <Image src='/logo.png' alt='logo' width={200} height={180} />
                    </a>
                </div>

                <div className="md:flex md:items-center md:gap-12">
                    <nav aria-label="Global" className="hidden md:block">
                        <ul className="flex items-center gap-6 text-sm">
                            <li><a className="text-black transition hover:text-black">Home</a></li>
                            <li><a className="text-gray-500 transition hover:text-black" href="dictionary">Dictionary</a></li>
                            <li><a className="text-gray-500 transition hover:text-black" href="exercise">Exercise</a></li>
                            <li><a className="text-gray-500 transition hover:text-black" href="detector">AI Detector</a></li>
                        </ul>
                    </nav>

                    <div className="flex items-center gap-4">
                        <div className="sm:flex sm:gap-4">
                            <Button className="rounded-md bg-gray-600 hover:bg-black/90 px-5 py-2.5 text-sm font-medium text-white shadow">
                                <LoginLink>Login</LoginLink>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </header>

  )
}

export default Header

'use client'

import { LogoutLink } from '@kinde-oss/kinde-auth-nextjs'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function Header() {
  return (
    <header className="bg-white sticky top-0 z-50">
        <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
                <div className="flex-1 md:flex md:items-center md:gap-12">
                    <Link href="/dashboard" className="block text-teal-600">
                        <span className="sr-only">Home</span>
                        <Image src='/logo.png' alt='logo' width={200} height={180} priority />
                    </Link>
                </div>

                <div className="md:flex md:items-center md:gap-12">
                    <nav aria-label="Global" className="hidden md:block">
                        <ul className="flex items-center gap-6 text-sm">
                            <li><Link className="text-gray-500 transition hover:text-black" href="/dashboard">Home</Link></li>
                            <li><Link className="text-gray-500 transition hover:text-black" href="/dictionary">Dictionary</Link></li>
                            <li><Link className="text-gray-500 transition hover:text-black" href="/exercise">Exercise</Link></li>
                            <li><Link className="text-black transition hover:text-black" href="/detector">AI Detector</Link></li>
                            <li><Link className="text-gray-500 transition hover:text-black" href="/account">Account</Link></li>
                        </ul>
                    </nav>

                    <div className="flex items-center gap-4">
                        <div className="sm:flex sm:gap-4">
                            <div className="rounded-md bg-gray-600 hover:bg-black/90 px-5 py-2.5 text-sm font-medium text-white shadow">
                            <LogoutLink>Logout</LogoutLink>
                            </div>
                        </div>

                        <div className="block md:hidden">
                            <button className="rounded bg-gray-100 p-2 text-gray-600 transition hover:text-gray-600/75">
                                <svg xmlns="http://www.w3.org/2000/svg" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </header>
  )
}

export default Header


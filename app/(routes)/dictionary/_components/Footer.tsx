import React from 'react'
import Image from 'next/image'

function Footer() {
  return (
    <footer className="bg-white border-t-8">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
            <a className="block">
                <span className="sr-only">Home</span>
                <Image src='/footers.png' alt='footers' width={200} height={180} className="mx-auto" />
            </a>

            <p className="mx-auto mt-6 max-w-md text-center leading-relaxed text-gray-500">
                Happy Learning Guys! <br />-lovenia
            </p>
        </div>

    </footer>
  )
}

export default Footer

import React from 'react'
import Image from 'next/image'

function Footer() {
  return (
    <footer className="bg-white">
        <div className="relative mx-auto max-w-screen-xl px-4 py-16 sm:px-6 lg:px-8 lg:pt-24">

            <div className="flex-1 md:flex md:items-center md:gap-12">
                <a className="block text-teal-600" href="#">
                    <span className="sr-only">Home</span>
                    <Image src='/footers.png' alt='footers' width={200} height={180} />
                </a>
            </div>

            <div className="lg:flex lg:items-end lg:justify-between">
            <div>
                <p className="mx-auto mt-6 max-w-md text-center leading-relaxed text-gray-500 lg:text-left">
                I will always hope this web-app soon will contribute in humanity by making communication accessible for everyone.
                </p>
            </div>
            </div>

            <p className="mt-32 text-center text-sm text-gray-500 lg:text-center">
            Developed with ♥ by Lovenia Alanza
            </p>
        </div>
    </footer>
  )
}

export default Footer

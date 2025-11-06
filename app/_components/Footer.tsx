import React from 'react'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-white">
        <div className="relative mx-auto max-w-screen-xl px-4 py-16 sm:px-6 lg:px-8 lg:pt-24">
            <div className="absolute end-4 top-4 sm:end-6 sm:top-6 lg:end-8 lg:top-8">
            <a
                className="inline-block rounded-full bg-black/80 p-2 text-white shadow transition hover:bg-black sm:p-3 lg:p-4"
                href=""
            >
                <span className="sr-only">Back to top</span>

                <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-5"
                viewBox="0 0 20 20"
                fill="currentColor"
                >
                <path
                    fillRule="evenodd"
                    d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z"
                    clipRule="evenodd"
                />
                </svg>
            </a>
            </div>

            <div className="flex-1 md:flex md:items-center md:gap-12">
                    <a className="block text-gray-600" href="#">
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
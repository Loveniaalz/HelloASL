import React from 'react'

function Banner() {
  return (
    <section className="bg-gray-50 -mt-16">
        <div className="mx-auto max-w-screen-xl px-4 py-16 lg:flex lg:h-screen lg:items-center">
            <div className="mx-auto max-w-xl text-center">
            <h1 className="text-3xl font-regular sm:text-5xl">
            Speak with your hands,
                <strong className="font-extrabold sm:block"> Connect with your heart. </strong>
            </h1>

            <p className="mt-4 sm:text-xl/relaxed">
                Learn American Sign Language with our easy-to-use web app!
                Connect, communicate, and break down barriers
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
                <a
                className="block w-full rounded bg-black/75 px-12 py-3 text-sm font-medium text-white shadow hover:bg-black focus:outline-none focus:ring sm:w-auto"
                href="dictionary"
                >
                Learn Now!
                </a>

                <a
                className="block w-full rounded px-12 py-3 text-sm font-medium text-black/75 shadow hover:text-black focus:outline-none focus:ring sm:w-auto"
                href="detector"
                >
                AI Detector
                </a>
            </div>
            </div>
        </div>
    </section>
  )
}

export default Banner

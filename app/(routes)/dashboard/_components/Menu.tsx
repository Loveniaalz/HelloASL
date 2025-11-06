import React from 'react'

function Menu() {
  return (
    <section>
        <div className="max-w-screen-xl mx-auto px-6 lg:py-16 text-center flex justify-center items-center">
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <a
            className="block rounded-xl border border-gray-100 p-6 shadow-sm hover:border-gray-200 hover:ring-1 hover:ring-gray-200 focus:outline-none focus:ring"
            href="dictionary"
        >
            <h2 className="mt-2 font-bold">Dictionary</h2>
            <p className="hidden sm:mt-1 sm:block sm:text-sm sm:text-gray-600">
                All ASL Letter Hand Signs Here!
            </p>
        </a>

        <a
            className="block rounded-xl border border-gray-100 p-6 shadow-sm hover:border-gray-200 hover:ring-1 hover:ring-gray-200 focus:outline-none focus:ring"
            href="exercise"
        >
            <h2 className="mt-2 font-bold">Exercise</h2>
            <p className="hidden sm:mt-1 sm:block sm:text-sm sm:text-gray-600">
                Test Your ASL Knowledge?
            </p>
        </a>

        <a
            className="block rounded-xl border border-gray-100 p-6 shadow-sm hover:border-gray-200 hover:ring-1 hover:ring-gray-200 focus:outline-none focus:ring"
            href="detector"
        >
            <h2 className="mt-2 font-bold">AI Detector</h2>
            <p className="hidden sm:mt-1 sm:block sm:text-sm sm:text-gray-600">
                Try our AI feature :D
            </p>
        </a>

        <a
            className="block rounded-xl border border-gray-100 p-6 shadow-sm hover:border-gray-200 hover:ring-1 hover:ring-gray-200 focus:outline-none focus:ring"
            href="account"
        >
            <h2 className="mt-2 font-bold">View Profile</h2>
            <p className="hidden sm:mt-1 sm:block sm:text-sm sm:text-gray-600">
                Set up your account and see your progress
            </p>
        </a>
    </div>
</div>

    </section>
  )
}

export default Menu

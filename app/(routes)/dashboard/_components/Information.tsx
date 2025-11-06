import React from 'react'

function Information() {
  return (
    <section className="overflow-hidden bg-gray-50 sm:grid sm:grid-cols-2">
        <div className="p-8 md:p-12 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-auto text-left"> {/* Changed this to text-left */}
            <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
                Message from Author
            </h2>

            <p className="hidden text-gray-500 md:mt-4 md:block">
                Learning American Sign Language is not just about picking up new words and signs; <br /><br />
                it's about understanding a rich language and culture that has often been overlooked. <br /><br />
                Whether you're interested in fostering deeper connections with the Deaf community,
                broadening your career prospects, or simply taking on the challenge of learning a new language,
                ASL offers a unique and valuable opportunity to do so. <br /><br />
                By committing to learning ASL, you're not just acquiring a skill; <br /><br />
                you're embracing a whole new way of thinking and communicating.
            </p>

                <div className="mt-4 md:mt-8">
                {/* Base */}

                    <a className="group relative inline-block focus:outline-none focus:ring" href="exercise">
                    <span
                        className="absolute inset-0 translate-x-1.5 translate-y-1.5 bg-black/20 transition-transform group-hover:bg-black group-hover:translate-x-0 group-hover:translate-y-0"
                    ></span>

                    <span
                        className="relative inline-block border-2 border-black px-8 py-3 text-sm font-bold uppercase tracking-widest text-black group-active:text-opacity-75 group-hover:text-white"
                    >
                        Open Exercise
                    </span>
                    </a>
                </div>
            </div>
        </div>

        <img
        alt=""
        src="https://images.unsplash.com/photo-1730886769116-2cbaf94588d0?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        className="h-56 w-full object-cover sm:h-full filter grayscale hue-rotate-180"
        />

    </section>

  )
}

export default Information

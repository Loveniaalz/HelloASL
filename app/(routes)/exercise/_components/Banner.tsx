import React from 'react'

function Banner() {
  return (
    <div>
      <section className="bg-gray-50">
  <div className="mx-auto max-w-screen-xl px-4 py-32 lg:flex lg:h-11 lg:items-center">
    <div className="mx-auto max-w-xl text-center">
      <h1 className="text-3xl font-extrabold sm:text-5xl">
        Hi!
        <strong className="font-extrabold text-black/80 sm:block"> Welcome to the game </strong>
      </h1>

      <p className="mt-4 sm:text-xl/relaxed">
        Finish All the level to ensure your knowledge in ASL
      </p>

      
    </div>
  </div>
</section>
    </div>
  )
}

export default Banner

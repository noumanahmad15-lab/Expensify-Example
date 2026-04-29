import React from 'react'

 const Enteremail = () => {
  return (


<section className="bg-green-950 py-20 px-6">
  <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">

   
    <div>
      <h1 className="text-white font-serif text-4xl md:text-3xl leading-tight mb-6">
        Ready to simplify your receipt and <br /> expense management process?
      </h1>

      <p className="text-gray-200 text-sm leading-relaxed">
        Enter your email or phone number to make your company's money go
        further with Expensify's <br /> time-saving spend management tools.
      </p>
    </div>

   
    <div className="flex flex-col gap-6">

  
      <div className="flex items-center bg-gray-200 rounded-full p-2 overflow-hidden">

        <input
          type="text"
          placeholder="Enter your email or phone number"
          className="flex-1 bg-transparent px-4 py-3 outline-none text-gray-700"
        />

        <button className="bg-green-500 hover:bg-green-600 cursor-pointer text-white px-6 py-3 rounded-full font-semibold transition">
          Get started for free
        </button>
      </div>

  
      <div className="flex items-center gap-4 text-white">
        <span>Or get started with</span>

        <div className="bg-white rounded-full p-2 cursor-pointer hover:scale-105 transition">
          <img
            src="https://cdn-icons-png.flaticon.com/512/281/281764.png"
            alt="Google"
            className="w-5 h-5"
          />
        </div>
      </div>

    </div>

  </div>
</section>
  )
}

export default Enteremail
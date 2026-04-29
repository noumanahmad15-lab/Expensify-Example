import React from 'react'
import img from '../assets/inbox.png'
import imgs from '../assets/reports.png'
const Expenses = () => {
  return (
    //  Top bar 

    <div className="min-h-screen bg-[rgb(6,27,9)] text-white p-6 absolute left-120 ">

      {/* Search */}
      <div className="flex items-center gap-5">
        <input
          type="text"
          placeholder="Search for something"
          className="w-200 max-w-3xl px-4 py-3 rounded-xl bg-[rgb(6,27,9)] border border-[#142b24] text-[18px]  text-white placeholder-gray-300 outline-none"
        />
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full flex items-center justify-center ">
          <img src={img} alt="icon"

          />
        </div>
      </div>

      {/* Buttons */}
      <div className='flex items-center gap-3'>
        <div className='text-white text-sm mt-7 border bg-green-950 w-30 rounded-2xl p-3'>

          Type:Expense

        </div>

        <div className='text-white text-sm mt-7 border bg-green-950 w-16 rounded-2xl p-3'>

          Status

        </div>

        <div className='text-white text-sm mt-7 border bg-green-950 w-16 rounded-2xl p-3'>

          Date

        </div>

        <div className='text-white text-sm mt-7 border bg-green-950 w-16 rounded-2xl p-3'>

          From

        </div>
      </div>

      <div className='mt-30 ml-20'>
        <img src={imgs} alt="image"
          className='h-50 w-80 ml-20'

        />
        <h1 className='text-3xl font-serif'>You haven't created any expenses yet</h1>
        <p className='text-[20px] ml-10 mt-3'>Use the green button below to create a expense.</p>

      </div>
<button className='text-sm ml-70 bg-[#0ed079] font-bold rounded-2xl p-3 mt-4'>Create expense</button>

    </div>

  )
}
export default Expenses
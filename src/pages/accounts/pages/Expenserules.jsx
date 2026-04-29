import React from 'react'

import img from '../../../assets/inbox.png'
import imgs from '../../../assets/reports.png'

const Expenserules = () => {
  return (
   <div className='bg-[rgb(6,27,9)] h-screen w-500 '
    >

      <header className='flex items-center gap-60  absolute left-15'>

        <h1 className='text-white text-2xl p-8 top-1 font-serif ml-70 '>Expenserules</h1>
        <img src={img} alt="icon"
          className=' h-10 w-10 ml-100'
        />
      </header>
<p className='absolute left-89 top-20 text-gray-400 text-[15px]'>These rules will apply to your expenses.</p>
      <img src={imgs} alt="image"
      className='h-67 w-103 absolute left-150 top-30'

      />

<div>

<h1 className='font-serif absolute left-165 text-2xl text-white top-95'>
  You haven't created any rules
</h1>

<p className='text-gray-400 absolute left-165 top-107 text-[16px]'>
  Add a rule to automate expense reporting.
</p>

<div className='flex absolute left-190 text-white top-120'>
  <button className='bg-green-400 w-30 p-2 font-bold text-[15px] rounded-full hover:bg-green-500 cursor-pointer flex items-center gap-2'>
    
    <svg width="20px" height="20px" viewBox="0 0 20 20" fill="none">
      <path fill="#ffffff" d="M9 17a1 1 0 102 0v-6h6a1 1 0 100-2h-6V3a1 1 0 10-2 0v6H3a1 1 0 000 2h6v6z"></path>
    </svg>

    New rule
  </button>
</div>




</div>


    </div>
  )
}

export default Expenserules
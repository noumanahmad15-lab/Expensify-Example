import React from 'react'
import img from '../assets/inbox.png'
import imgs from '../assets/workspases.png'
const Workspaces = () => {
  return (
    <div className='bg-[rgb(6,27,9)] h-screen w-500 '
    >

      <header className='flex items-center gap-160  absolute left-20'>

        <h1 className='text-white text-2xl font-semibold p-8 top-1 font-serif '>Workspaces</h1>
        <img src={img} alt="icon"
          className=' h-10 w-10 ml-100'
        />
      </header>

      <img src={imgs} alt="image"
      className='h-67 w-103 absolute left-130 top-30'

      />

<div>

<h1 className='font-serif absolute left-145 text-2xl font-semibold text-white top-95'>You have no workspaces</h1>
<p className='text-gray-400 absolute font-semibold left-115 top-107 text-[16px] '>Track receipts, reimburse expenses, manage travel, send invoices, and more.</p>

<button className='absolute left-167 text-white top-120 bg-[#0ed079] p-4 font-bold text-[14px] rounded-4xl hover:bg-green-500 cursor-pointer'>
  New workspace
</button>





</div>


    </div>
  )
}

export default Workspaces
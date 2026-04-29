import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Reports = () => {
  return (
    <div>



      <div className='h-screen  bg-[rgb(6,27,9)]  text-white right-0 absolute  left-24  font-serif border-[#142b24] '>
        <h1 className='text-white p-3 font-bold text-2xl font-serif '>Reports</h1>
        <div className='flex flex-col mt-5'>
          <Link className='p-3 font-bold ' to={'Reports1'}>Reports</Link>
          <Link className='p-3 font-bold ' to={'Expenses'}>Expenses</Link>
          <Link className='p-3 font-bold ' to={'Chats'}>Chats</Link>
        </div>
      </div>
      <div>
        <Outlet />
      </div>
    </div>
  )
}

export default Reports
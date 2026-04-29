
import React from 'react'
import trophy from '../assets/download.svg'

const Navbar = () => {
  return (
    <nav className='bg-[#002e22] text-white text-center p-2'>

      <div className='flex justify-center items-center'>
        <img src={trophy} alt="icon" className='p-2' />  <p>  Expensify named a TrustRadius Buyer's Choice 2026 award winner. Read More</p>
      </div>

    </nav>
  )
}

export default Navbar

import React from 'react'
import imgz from "../assets/inbox.png"
import imgzz from '../assets/tree-2-svgrepo-com.svg'
const Home = () => {
  return (
    <div className='bg-[rgb(6,27,9)] h-screen w-500   '
    >
     <div className='flex gap-4 p-4 '>
     <h1 className='text-white p-2 fixed left-25 font-serif text-2xl '>Home</h1>
       
         <svg className='relative left-360 ' width="25px" height="30px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fill-rule="evenodd" clip-rule="evenodd" d="M17.0392 15.6244C18.2714 14.084 19.0082 12.1301 19.0082 10.0041C19.0082 5.03127 14.9769 1 10.0041 1C5.03127 1 1 5.03127 1 10.0041C1 14.9769 5.03127 19.0082 10.0041 19.0082C12.1301 19.0082 14.084 18.2714 15.6244 17.0392L21.2921 22.707C21.6828 23.0977 22.3163 23.0977 22.707 22.707C23.0977 22.3163 23.0977 21.6828 22.707 21.2921L17.0392 15.6244ZM10.0041 17.0173C6.1308 17.0173 2.99087 13.8774 2.99087 10.0041C2.99087 6.1308 6.1308 2.99087 10.0041 2.99087C13.8774 2.99087 17.0173 6.1308 17.0173 10.0041C17.0173 13.8774 13.8774 17.0173 10.0041 17.0173Z" fill="#9d9b9b"></path> </g></svg>
           <img src={imgz} alt="image"
             className='w-8 h-8 rounded-full relative left-360 '
           />
      
</div>
<div className='grid grid-cols-3 gap-6'>

   <div className="bg-[#0b2a1f] rounded-2xl p-10 text-center h-64 flex flex-col ml-100 mt-20 w-150">

      <h2 className="text-gray-300 text-sm mb-6 flex justify-baseline font-bold">
        For you
      </h2>
<img src={imgzz} alt="" 
className='h-20 w-20 ml-55'
/>
      <h3 className="text-white text-2xl font-semibold">
        All caught up
      </h3>

      <p className="text-gray-400 mt-2 text-[16px] font-semibold">
      Time to relax but stay tuned for future tasks.
      </p>

    </div>

   <div className="bg-[#0b2a1f] rounded-2xl p-6 ml-90 mt-20 h-64 w-120">

      <h2 className="text-white text-2xl mb-6">
        Announcements
      </h2>

      <div className="space-y-6">

        <div className="flex gap-4 items-center">
          <div className="bg-[#063b29] p-2 rounded text-center">
            <p className="text-xs text-gray-300">Feb</p>
            <p className="text-white font-bold">19</p>
          </div>

          <div>
            <p className="text-gray-400 text-sm">
              Product update
            </p>

            <p className="text-white text-sm">
              Smarter spend controls & Concierge anywhere
            </p>
          </div>
        </div>

        <div className="flex gap-4 items-center">
          <div className="bg-[#063b29] p-2 rounded text-center">
            <p className="text-xs text-gray-300">Feb</p>
            <p className="text-white font-bold">18</p>
          </div>

          <div>
            <p className="text-gray-400 text-sm">
              Product update
            </p>

            <p className="text-white text-sm">
              New Home page & upgraded Insights analytics
            </p>
          </div>
        </div>

      </div>

    </div>

</div>


    </div>



  )

  
}


export default Home
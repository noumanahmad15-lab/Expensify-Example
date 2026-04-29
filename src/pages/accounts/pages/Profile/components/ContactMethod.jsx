import React, { useState } from 'react';

const ContactMethod = () => {

  const [contact, setcontact] = useState(false);

  return (
    <div>

      <div className="flex items-center justify-between hover:cursor-pointer">

        {/* Left Side */}
        <div className="flex flex-col  gap-1 mt-5">

          <div onClick={() => setcontact(true)}>
            <span className="text-gray-400 text-[15px]">Contact Method</span>
          </div>

          {/* Modal */}
          {contact && (
            <div className="fixed inset-0 h-screen flex items-center justify-center bg-black/50 z-50">

              <div className=" right-0 h-137.5 relative left-107 bg-black w-100 rounded-xl shadow-xl p-4">

                {/* Header */}
                <div className="flex items-center gap-2 mb-4 cursor-pointer" onClick={() => setcontact(false)}>
                  <svg
                    fill="#bababa"
                    height="20px"
                    width="20px"
                    viewBox="0 0 477.18 477.18"
                  >
                    <path d="M145.188,238.575l215.5-215.5c5.3-5.3,5.3-13.8,0-19.1s-13.8-5.3-19.1,0l-225.1,225.1c-5.3,5.3-5.3,13.8,0,19.1l225.1,225c2.6,2.6,6.1,4,9.5,4s6.9-1.3,9.5-4c5.3-5.3,5.3-13.8,0-19.1L145.188,238.575z" />
                  </svg>

                  <h2 className="text-white text-lg font-semibold">
                    Contact Methods
                  </h2>
                </div>

                {/* Content */}
                <p className='text-[13px] text-gray-300 mb-3'>
                  Add more ways to log in and send receipts to Expensify.
                </p>

                <p className='text-[13px] text-gray-300 mb-3'>
                  Add an email address to forward receipts to receipts@expensify.com
                  or add a phone number to text receipts to 47777 (US numbers only).
                </p>

                <p className='text-[13px] text-white mb-5'>
                  nouman.ahmad15@gmail.com <br />
                  <span className='text-gray-400'>
                    We'll use this method to contact you.
                  </span>
                </p>

                {/* Button */}
                <button className='bg-green-500 hover:bg-green-600 text-white rounded-3xl text-sm py-3 w-full mt-10'>
                  New contact method
                </button>

              </div>
            </div>
          )}

        </div>

        {/* Right Arrow */}
        <div className="text-gray-400 text-2xl mt-5">
          <svg
            width="25px"
            height="30px"
            viewBox="0 0 1024 1024"
            className="icon"
          >
            <path
              d="M364.8 106.666667L298.666667 172.8 637.866667 512 298.666667 851.2l66.133333 66.133333L768 512z"
              fill="#b8b8b8"
            />
          </svg>
        </div>

      </div>

    </div>
  );
};

export default ContactMethod;
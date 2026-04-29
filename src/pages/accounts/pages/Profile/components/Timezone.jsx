import React, { useState } from 'react';

const Timezone = () => {

  const [showModal, setShowModal] = useState(false);
  const [enabled, setEnabled] = useState(true);

  return (
    <div>

      <div className="flex items-center justify-between hover:cursor-pointer">

        {/* Left Side */}
        <div className="flex flex-col gap-1 mt-5">
          <div onClick={() => setShowModal(true)}>
            <span className="text-gray-400 text-[15px] ">Time Zones</span>
            <span className="text-white text-[15px] flex font-medium">
              Asia/Karachi
            </span>
          </div>
        </div>

        {/* Modal */}
        {showModal && (
          <div className='fixed inset-0 h-screen flex items-center justify-center bg-black/50 z-50'>

            <div className='relative bg-black w-105 h-screen left-107 rounded-xl shadow-xl p-6'>

              {/* Header */}
              <div
                className='flex items-center gap-3 text-white text-lg font-semibold cursor-pointer'
                onClick={() => setShowModal(false)}
              >
                <svg
                      fill="#bababa"
                      height="20px"
                      width="20px"
                      viewBox="0 0 477.18 477.18"
                    >
                      <path d="M145.188,238.575l215.5-215.5c5.3-5.3,5.3-13.8,0-19.1s-13.8-5.3-19.1,0l-225.1,225.1c-5.3,5.3-5.3,13.8,0,19.1l225.1,225c2.6,2.6,6.1,4,9.5,4s6.9-1.3,9.5-4c5.3-5.3,5.3-13.8,0-19.1L145.188,238.575z" />
                    </svg> Timezone
              </div>

              {/* Description */}
              <p className='text-[13px] text-gray-300 mt-6'>
                Your timezone is shown on your profile.
              </p>

              {/* Toggle */}
              <div className='flex items-center justify-between mt-8'>
                <p className='text-[13px] text-white'>
                  Automatically determine your location
                </p>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setEnabled(!enabled);
                  }}
                  className={`w-14 h-8 flex items-center rounded-full p-1 transition 
                  ${enabled ? "bg-green-500" : "bg-gray-500"}`}
                >
                  <div
                    className={`bg-black w-6 h-6 rounded-full transform transition
                    ${enabled ? "translate-x-6" : "translate-x-0"}`}
                  />
                </button>
              </div>

            </div>

          </div>
        )}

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

export default Timezone;
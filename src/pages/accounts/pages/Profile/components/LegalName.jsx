import React, { useState } from 'react';

const LegalName = () => {

  const [showModal, setShowModal] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [savedName, setSavedName] = useState("");

  const handleSave = () => {
    const fullName = firstName + " " + lastName;
    setSavedName(fullName);
    setShowModal(false);
  };
  return (
    <div>

      <div className='bg-green-950 w-full max-w-150 rounded-2xl mt-7 flex flex-col  gap-1'>



        <div className="flex items-center justify-between hover:cursor-pointer">

          {/* Left */}
          <div className="flex flex-col gap-1 ">
            <div onClick={() => setShowModal(true)}>
              <span className="text-gray-400 text-[15px]">Legal Name</span>
              <span className="text-white flex flex-col text-sm">
                {savedName || "Legal Name"}
              </span>
            </div>
          </div>

          {/* Modal */}
          {showModal && (
            <div className="fixed inset-0 h-screen flex items-center justify-center bg-black/50 z-50">

              <div className="relative left-107 h-screen bg-black w-105 rounded-xl shadow-xl p-6">

                {/* Header */}
                <div
                  className='flex items-center gap-2 text-white text-lg font-semibold cursor-pointer mb-4'
                  onClick={() => setShowModal(false)}
                >
                  <svg
                    fill="#bababa"
                    height="20px"
                    width="20px"
                    viewBox="0 0 477.18 477.18"
                  >
                    <path d="M145.188,238.575l215.5-215.5c5.3-5.3,5.3-13.8,0-19.1s-13.8-5.3-19.1,0l-225.1,225.1c-5.3,5.3-5.3,13.8,0,19.1l225.1,225c2.6,2.6,6.1,4,9.5,4s6.9-1.3,9.5-4c5.3-5.3,5.3-13.8,0-19.1L145.188,238.575z" />
                  </svg> Legal Name
                </div>

                {/* Inputs */}
                <div className='flex flex-col gap-3 mt-4'>
                  <input
                    className='p-3 bg-transparent border text-[15px] font-light border-green-400 rounded-xl text-white outline-none'
                    type="text"
                    placeholder='Legal first name'
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />

                  <input
                    className='p-3 bg-transparent border text-[15px] font-light border-green-400 rounded-xl text-white outline-none'
                    type="text"
                    placeholder='Legal last name'
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </div>

                {/* Button */}
                <button
                  onClick={handleSave}
                  className="bg-green-500 hover:bg-green-600 transition font-light text-white mt-6 w-full text-[15px] rounded-xl py-3"
                >
                  Save
                </button>

              </div>
            </div>
          )}

          {/* Right Arrow */}
          <div className="text-gray-400 text-2xl ">
            <svg
              width="25px"
              height="30px"
              viewBox="0 0 1024 1024"
              className="icon absolute right-11"
            >
              <path
                d="M364.8 106.666667L298.666667 172.8 637.866667 512 298.666667 851.2l66.133333 66.133333L768 512z"
                fill="#b8b8b8"
              />
            </svg>
          </div>

        </div>

      </div>

    </div>
  );
};

export default LegalName;
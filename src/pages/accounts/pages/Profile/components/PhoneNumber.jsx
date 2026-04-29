import React, { useState } from 'react';

const PhoneNumber = () => {

  const [showModal, setShowModal] = useState(false);
  const [phone, setPhone] = useState("");
  const [savedPhone, setSavedPhone] = useState("");

  const handleSave = () => {
    setSavedPhone(phone);
    setShowModal(false);
  };

  return (
    <div>

      <div className="flex items-center justify-between hover:cursor-pointer">

        {/* Left Side */}
        <div className="flex flex-col gap-1 mt-5">
          <div onClick={() => setShowModal(true)}>
            <span className="text-gray-400 text-[15px]">Phone Number</span>

            <span className="text-white text-[15px] flex font-medium">
              {savedPhone ? savedPhone : "Add your phone number"}
            </span>
          </div>
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 h-screen flex items-center justify-center bg-black/50 z-50">

            <div className="relative left-107 h-screen bg-black w-105 rounded-xl shadow-xl p-6">

              {/* Header */}
              <div
                className="flex items-center gap-2 text-white text-lg font-semibold cursor-pointer mb-4"
                onClick={() => setShowModal(false)}
              >
             <svg
                      fill="#bababa"
                      height="20px"
                      width="20px"
                      viewBox="0 0 477.18 477.18"
                    >
                      <path d="M145.188,238.575l215.5-215.5c5.3-5.3,5.3-13.8,0-19.1s-13.8-5.3-19.1,0l-225.1,225.1c-5.3,5.3-5.3,13.8,0,19.1l225.1,225c2.6,2.6,6.1,4,9.5,4s6.9-1.3,9.5-4c5.3-5.3,5.3-13.8,0-19.1L145.188,238.575z" />
                    </svg> Phone Number
              </div>

              {/* Input */}
              <input
                type="tel"
                placeholder="Enter phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-3 bg-transparent border text-[15px] border-green-400 rounded-xl text-white outline-none"
              />

              {/* Button */}
              <button
                onClick={handleSave}
                className="bg-green-500 text-[15px] hover:bg-green-600 transition text-white font-medium mt-6 w-full rounded-xl py-3"
              >
                Save
              </button>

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

export default PhoneNumber;
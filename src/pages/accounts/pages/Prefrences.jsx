import img from "../../../assets/inbox.png";
import imgz from "../../../assets/pref.png";
import React, { useState } from "react";

const Prefrences = () => {
  const [isOn, setIsOn] = useState(true);
  const [isOn2, setIsOn2] = useState(true);

  return (
    // Top Bar

    <div className="text-white absolute left-90 bg-[rgb(6,27,9)] h-auto w-full ">
      <div className="flex items-center gap-80 sticky top-0 z-50 bg-[rgb(6,27,9)] h-18">
        <h1 className="text-2xl font-semibold font-serif">Prefrences</h1>
        <svg
          className="relative left-93"
          width="25px"
          height="30px"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
          <g
            id="SVGRepo_tracerCarrier"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></g>
          <g id="SVGRepo_iconCarrier">
            {" "}
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M17.0392 15.6244C18.2714 14.084 19.0082 12.1301 19.0082 10.0041C19.0082 5.03127 14.9769 1 10.0041 1C5.03127 1 1 5.03127 1 10.0041C1 14.9769 5.03127 19.0082 10.0041 19.0082C12.1301 19.0082 14.084 18.2714 15.6244 17.0392L21.2921 22.707C21.6828 23.0977 22.3163 23.0977 22.707 22.707C23.0977 22.3163 23.0977 21.6828 22.707 21.2921L17.0392 15.6244ZM10.0041 17.0173C6.1308 17.0173 2.99087 13.8774 2.99087 10.0041C2.99087 6.1308 6.1308 2.99087 10.0041 2.99087C13.8774 2.99087 17.0173 6.1308 17.0173 10.0041C17.0173 13.8774 13.8774 17.0173 10.0041 17.0173Z"
              fill="#9d9b9b"
            ></path>{" "}
          </g>
        </svg>
        <img
          src={img}
          alt="image"
          className="w-8 h-8 rounded-full relative left-15 "
        />
      </div>

      <div className="bg-[#0b2a1f] h-200 w-200 rounded-2xl">
        <img src={imgz} alt="" className="rounded-t-2xl" />

        <div className="flex flex-col p-10 gap-3">
          <h1 className="text-white font-semibold ">App preferences</h1>
          <div className="flex justify-between">
            <p className="text-white mt-1">
              Receive relevant feature updates and Expensify news
            </p>
            <div
              onClick={() => setIsOn(!isOn)}
              className={`w-20 h-10 flex items-center rounded-2xl p-1 cursor-pointer transition duration-300 ${
                isOn ? "bg-green-400" : "bg-gray-400"
              }
            
            
            `}
            >
              <div
                className={`bg-black w-8 h-8 rounded-full shadow-md transform transition duration-300 ${
                  isOn ? "translate-x-10" : "translate-x-0"
                }`}
              ></div>
            </div>
          </div>
          <div className="flex justify-between">
            <p className="text-white mt-2">Mute all sounds from Expensify</p>
            <div
              onClick={() => setIsOn2(!isOn2)}
              className={`w-20 h-10 flex items-center rounded-2xl p-1 cursor-pointer transition duration-300 ${
                isOn2 ? "bg-green-400" : "bg-gray-400"
              }
            
            
            `}
            >
              <div
                className={`bg-black w-8 h-8 rounded-full shadow-md transform transition duration-300 ${
                  isOn2 ? "translate-x-10" : "translate-x-0"
                }`}
              ></div>
            </div>
          </div>
          <div className="flex items-center justify-between w-full py-4">
            {/* Left Text */}
            <div>
              <p className="text-gray-400 text-sm">Priority mode</p>
              <p className="text-white">Most recent</p>
            </div>

            {/* Right Arrow */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 1024 1024"
              className="text-gray-400"
            >
              <path
                d="M364.8 106.666667L298.666667 172.8 637.866667 512 298.666667 851.2l66.133333 66.133333L768 512z"
                fill="currentColor"
              />
            </svg>
          </div>
          <div className="flex items-center justify-between w-full py-4">
            <div>
              <p className="text-gray-400">Language</p>
              <p className="text-white">English</p>
            </div>
            <svg
              width="20"
              height="20"
              viewBox="0 0 1024 1024"
              className="text-gray-400"
            >
              <path
                d="M364.8 106.666667L298.666667 172.8 637.866667 512 298.666667 851.2l66.133333 66.133333L768 512z"
                fill="currentColor"
              />
            </svg>
          </div>

          <div className="flex items-center justify-between w-full py-4">
            <div>
              {" "}
              <p className="text-gray-400">Payment currency</p>
              <p className="text-white">PKR - RS</p>
            </div>
            <svg
              width="20"
              height="20"
              viewBox="0 0 1024 1024"
              className="text-gray-400"
            >
              <path
                d="M364.8 106.666667L298.666667 172.8 637.866667 512 298.666667 851.2l66.133333 66.133333L768 512z"
                fill="currentColor"
              />
            </svg>
          </div>

          <div className="flex items-center justify-between w-full py-4">
            <div>
              {" "}
              <p className="text-gray-400">Theme</p>
              <p className="text-white">Use device settings</p>
            </div>
            <svg
              width="20"
              height="20"
              viewBox="0 0 1024 1024"
              className="text-gray-400"
            >
              <path
                d="M364.8 106.666667L298.666667 172.8 637.866667 512 298.666667 851.2l66.133333 66.133333L768 512z"
                fill="currentColor"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Prefrences;

import React from "react";
import img from "../../../assets/inbox.png";
import imgz from "../../../assets/security.png";
const Security = () => {
  return (
    <div className="text-white absolute left-95 bg-[rgb(6,27,9)] h-auto w-full ">
      <div className="flex items-center gap-80 sticky top-0 z-50 bg-[rgb(6,27,9)] h-18">
        <h1 className="text-2xl font-semibold font-serif">Security</h1>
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

      <div className="bg-[#0b2a1f] h-170 w-200 rounded-2xl">
        <img src={imgz} alt="image" className="rounded-t-2xl" />

        <div className="p-9 flex flex-col gap-2">
          <h1 className="text-white font-bold text-[20px]">Security options</h1>
          <p className="text-gray-400 text-[16px]">
            Enable two-factor authentication to keep your account safe.
          </p>
        </div>

        <div className="p-9 flex flex-col gap-10">
          <div className="flex justify-between font-bold">
            <p>Two-factor authentication</p>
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

          <div className="flex justify-between font-bold">
            <p>Merge accounts</p>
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

          <div className="flex justify-between font-bold">
            <p>Report suspicious activity</p>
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

          <div className="flex justify-between font-bold">
            <p>Close account</p>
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

      <div className="bg-[#0b2a1f] h-60 w-200 mt-6 rounded-2xl">
        <div className=" p-9 flex flex-col gap-2">
          <h1 className="text-white font-bold text-[20px]">
            Copilot: Delegated access
          </h1>
          <p className="text-gray-400">
            Allow other members to access your account
          </p>

          <div className="flex justify-between ">
            <h1 className="font-bold mt-8 p-5">Add copilot</h1>
                  <svg
              width="20"
              height="20"
              viewBox="0 0 1024 1024"
              className="text-gray-400 mt-14"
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
export default Security;

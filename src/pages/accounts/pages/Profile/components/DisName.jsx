import React, { useState } from 'react';

const DisName = () => {

  const [displayname, setdisplayname] = useState(false);
  const [Fname, setFname] = useState("");
  const [Lname, setLname] = useState("");
  const [displaydata, setdisplaydata] = useState([]);

  const handlesave = (e) => {
    e.preventDefault();

    const data = {
      Fname,
      Lname,
    };

    setdisplaydata([data]);
    setdisplayname(false);
  };

  return (
    <div>

      <div className="flex items-center justify-between hover:cursor-pointer">

        {/* Left Side */}
        <div className="flex flex-col gap-1 mt-5">

          <div onClick={() => setdisplayname(true)}>
            <span className="text-gray-400 text-[15px]"> Display Name</span>

            <div className="text-white text-[15px] font-medium">
              {displaydata.length === 0 ? (
                <p className="text-gray-500">Add your name</p>
              ) : (
                displaydata.map((p, index) => (
                  <div key={index}>
                    <h1>{p.Fname}</h1>
                    <h1>{p.Lname}</h1>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Modal */}
          {displayname && (
            <div className="fixed inset-0 h-screen flex items-center justify-center bg-black/50 z-50">

              <div className="absolute right-1 h-screen bg-[#121212] w-105 rounded-xl shadow-xl p-6">

                {/* Header */}
                <div className="flex justify-between items-center mb-4">
                  <div onClick={() => setdisplayname(false)}>
                    <h2 className="text-white flex gap-2 text-lg font-semibold">    <svg
                      fill="#bababa"
                      height="20px"
                      width="20px"
                      viewBox="0 0 477.18 477.18"
                    >
                      <path d="M145.188,238.575l215.5-215.5c5.3-5.3,5.3-13.8,0-19.1s-13.8-5.3-19.1,0l-225.1,225.1c-5.3,5.3-5.3,13.8,0,19.1l225.1,225c2.6,2.6,6.1,4,9.5,4s6.9-1.3,9.5-4c5.3-5.3,5.3-13.8,0-19.1L145.188,238.575z" />
                    </svg>
                      Display Name</h2>
                  </div>

                </div>

                {/* Description */}
                <p className="text-gray-400 text-sm mb-5">
                  Your display name is shown on your profile.
                </p>

                {/* Form */}
                <form onSubmit={handlesave} className="flex flex-col gap-4">

                  <input
                    type="text"
                    placeholder="First name"
                    value={Fname}
                    onChange={(e) => setFname(e.target.value)}
                    className="bg-[#1f1f1f] text-white text-[15px] font-light p-3 rounded-lg outline-none focus:ring-2 focus:ring-green-500"
                  />

                  <input
                    type="text"
                    placeholder="Last name"
                    value={Lname}
                    onChange={(e) => setLname(e.target.value)}
                    className="bg-[#1f1f1f] text-white text-[15px] font-light p-3 rounded-lg outline-none focus:ring-2 focus:ring-green-500"
                  />

                  <button
                    type="submit"
                    className="bg-green-400 text-[15px] hover:bg-green-600 transition text-white py-3 rounded-lg font-light mt-2"
                  >
                    Save
                  </button>

                </form>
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

export default DisName;
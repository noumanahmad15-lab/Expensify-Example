import React, { useState } from 'react';

const Address = () => {

  const [open, setOpen] = useState(false);
  const [address, setadress] = useState({});

  const [form, setForm] = useState({
    line1: "",
    line2: "",
    country: "Pakistan",
    state: "",
    city: "",
    zip: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    // console.log(form);
    setOpen(false);
    setadress(form)

  };

  return (
    <div>

      {/* Row */}
      <div
        onClick={() => setOpen(true)}
        className="flex justify-between items-center hover:cursor-pointer mt-5"
      >

        {/* Left side (text) */}
        <div className="flex flex-col">
          <span className="text-gray-400 text-[15px]">Address</span>
          <span className="text-[15px]">
            {address.line1} {address.line2} {address.state} {address.city} {address.zip} 
          </span>
        </div>

        {/* Right side (arrow) */}
        <svg width="25px" height="30px" viewBox="0 0 1024 1024">
          <path
            d="M364.8 106.666667L298.666667 172.8 637.866667 512 298.666667 851.2l66.133333 66.133333L768 512z"
            fill="#b8b8b8"
          />
        </svg>

      </div>

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${open ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
        onClick={() => setOpen(false)}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-105 bg-black text-white z-50 transform transition-transform duration-300 ease-in-out ${open ? "translate-x-0" : "translate-x-full"
          }`}
      >

        {/* Header */}
        <div className="flex items-center gap-3 p-5 bg-black">
          <button onClick={() => setOpen(false)}><svg
            fill="#bababa"
            height="20px"
            width="20px"
            viewBox="0 0 477.18 477.18"
          >
            <path d="M145.188,238.575l215.5-215.5c5.3-5.3,5.3-13.8,0-19.1s-13.8-5.3-19.1,0l-225.1,225.1c-5.3,5.3-5.3,13.8,0,19.1l225.1,225c2.6,2.6,6.1,4,9.5,4s6.9-1.3,9.5-4c5.3-5.3,5.3-13.8,0-19.1L145.188,238.575z" />
          </svg></button>
          <h1 className="text-lg font-semibold">Address</h1>
          <div>

          </div>
        </div>

        {/* Form */}
        <div className="flex flex-col gap-4 p-5 overflow-y-auto h-[calc(100%-140px)]">

          <input
            name="line1"
            placeholder="Address line 1"
            value={form.line1}
            onChange={handleChange}
            className="bg-transparent border text-[15px] border-green-700 rounded-xl p-3 outline-none"
          />

          <input
            name="line2"
            placeholder="Address line 2"
            value={form.line2}
            onChange={handleChange}
            className="bg-transparent border text-[15px] border-green-700 rounded-xl p-3 outline-none"
          />

          {/* Country */}
          <div className="flex justify-between items-center border-green-700 pb-2">
            <div>
              <p className="text-gray-400 text-[15px]">Country</p>
              <p className='text-[15px]'>{form.country}</p>
            </div>
            <span>›</span>
          </div>

          <input
            name="state"
            placeholder="State / Province"
            value={form.state}
            onChange={handleChange}
            className="bg-transparent border text-[15px] border-green-700 rounded-xl p-3 outline-none"
          />

          <input
            name="city"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
            className="bg-transparent border text-[15px] border-green-700 rounded-xl p-3 outline-none"
          />

          <div>
            <input
              name="zip"
              placeholder="Zip / Postcode"
              value={form.zip}
              onChange={handleChange}
              className="bg-transparent border text-[15px] border-green-700 rounded-xl p-3 outline-none w-full"
            />
            <p className="text-gray-400 text-xs mt-1">
              e.g. 78219, 84497, 62102
            </p>
          </div>

        </div>

        {/* Save Button */}
        <div className="p-2 ml-5 border-green-800">
          <button
            onClick={handleSave}
            className=" bg-green-500 hover:bg-green-600 rounded-full py-4 text-[15px] w-90 font-medium"
          >
            Save
          </button>
        </div>

      </div>

    </div>
  );
};

export default Address;
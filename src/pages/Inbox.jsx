import React from "react";
import { Link, Outlet } from "react-router-dom";
import img from "../assets/inbox.png";

const Inbox = () => {
  return (
    <div className="flex w-full">
      <div className="h-screen w-[90vw] bg-[rgb(6,27,9)] fixed left-20 text-white font-serif">
        <div className="flex flex-col flex-1  ">
          <h1 className="text-white text-2xl mb-3 p-5">Inbox</h1>
          
        </div>
        <div className="bg-[#0b4230] rounded-xl ml-2   w-57  p-1   flex gap-2    items-center">
          <img src={img} alt="logo" className="w-10 h-10 rounded-full" />
          <Link className="    text-[15px] " to={"chat"}>
            {" "}
            <span className="opacity-[0.6]">Concierge</span> <br />
             <span className="text-[11px]   opacity-[0.6]">It looks like that might have been</span>

           
          </Link>
        </div>
      </div>
      <div className="relative  border-l-2 border-[#142b24]">
        <Outlet />
      </div>
    </div>
  );
};

export default Inbox;

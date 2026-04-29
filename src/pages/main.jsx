import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function Main() {
  return (
    <div className="flex justify-center bg-[rgb(6,27,9)] h-screen ">
     <h1 className="text-3xl font-semibold text-white mt-50 font-serif">Welcome to dashboard
      </h1> 
      <Sidebar />
      <div>
        <Outlet />
      </div>
    </div>
  );
}

export default Main;

import React from "react";
import { Link } from "react-router-dom";
import "remixicon/fonts/remixicon.css";

export default function Sidebar() {
  return (
    <div className="px-8 py-8 font-medium h-full text-white w-60.25 bg-[#152259]">

      <nav className="flex flex-col justify-between h-full">

        <div className="flex flex-col gap-10">
          

          <div className="flex flex-col">

            <img
              className="w-15 rounded-full ml-8"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZfVNkOfatP-eziznB7dhffPUaOTl1p7GHQw&s"
              alt=""
            />
            <h1 className="mt-5">Udemy Academy</h1>
            
          </div>

         <div className="border w-100 mt-5  -mx-8 "></div>
        
          <ul className="flex flex-col gap-5">

            <Link to="/" className="flex gap-4 p-2 hover:bg-blue-400 transition duration-300 w-fit rounded-lg">
              <i className="ri-home-4-line"></i> Dashboard
            </Link>

            <Link to="/teachers" className="flex gap-4 p-2 hover:bg-blue-400 w-fit transition duration-300 rounded-lg">
              <i className="ri-presentation-fill"></i> Teachers
            </Link>

            <Link to="/students" className="flex gap-4 p-2 hover:bg-blue-400 w-fit transition duration-300 rounded-lg">
              <i className="ri-graduation-cap-line"></i> Students
            </Link>

            <Link to="/biling" className="flex gap-4 p-2 hover:bg-blue-400 w-fit transition duration-300 rounded-lg">
              <i className="ri-bank-line"></i> Billing
            </Link>

            <Link to="/exam" className="flex gap-4 p-2 hover:bg-blue-400 w-fit transition duration-300 rounded-lg">
              <i className="ri-file-chart-line"></i> Exams
            </Link>

          </ul>

        </div>
         

        <div className="flex gap-4 p-2 w-fit transition duration-300 hover:bg-blue-400 rounded-lg cursor-pointer">

          <i className="ri-settings-5-line"></i> Settings
        </div>

      </nav>
    </div>
  );
}

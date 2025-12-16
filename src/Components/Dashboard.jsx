import React from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (

    <div className=" p-20 text-black overflow-y-auto h-full">

      <h1 className="text-3xl mb-10 font-sm">Welcome to your Dashboard Udemy School</h1>

      <div className="flex flex-col gap-8 max-w-2xl">

        <div className="hover:bg-gray-100 flex flex-col gap-3 p-3 cursor-pointer">

         <div className="flex gap-3 text-2xl font-medium">

            <i className="ri-bank-fill"></i>
             <h2 className="">Add other admins</h2>

         </div>

          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eligendi odio accusamus ratione dignissimos ut consequatur eos, officiis voluptas reiciendis voluptatum.</p>
          
        </div>

        <div
          onClick={() => navigate("/students/addstudents")}
          className="hover:bg-gray-100 p-3 flex flex-col gap-3 cursor-pointer"
        >
          <div className="flex gap-3 text-2xl font-medium">

            <i className="ri-graduation-cap-line"></i>
             <h2 className="">Add Students</h2>
         </div>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Laborum rerum molestiae quod! Deleniti ex quisquam praesentium deserunt illo dolor minus.</p>
        </div>

        <div
          onClick={() => navigate("/teachers/addteacher")}
          className="hover:bg-gray-100 flex flex-col gap-3 p-3 cursor-pointer"
        >
          <div className="text-2xl font-medium flex gap-3">
            <i className="ri-presentation-line"></i>
            <h2>Add Teachers</h2>
          </div>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Error natus ipsam vel architecto dolorem! Officiis hic amet odio nesciunt assumenda?</p>
        </div>

      </div>
    </div>
  );
}

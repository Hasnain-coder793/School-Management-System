import React from "react";
import { useNavigate } from "react-router-dom";
import { MdDelete } from "react-icons/md";
import { useTeacherContext } from "./TeacherContext";

export default function Teachers() {
  const navigate = useNavigate();
  const { teachers, deleteTeacher } = useTeacherContext();

  return (
    <div className="text-black p-6 h-full flex flex-col">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-medium">Teachers</h1>

        <button
          onClick={() => navigate("/teachers/addteacher")}
          className="bg-blue-500 hover:bg-blue-400 active:scale-95 font-medium text-white rounded-sm px-3 py-2"
        >
          Add Teachers
        </button>
      </div>

      {/* SCROLLABLE LIST */}
      <div className="flex-1 overflow-y-auto flex flex-col gap-3 pr-3 p-5">

        {teachers.length==0?(
          <div className="flex justify-center text-gray-400">
          No teachers added yet 
        </div>):(teachers.map((teacher, index) => (
          <div
            key={index}
            className="shadow-lg rounded-sm p-4 flex justify-between items-start"
          >
            <div>
              <p><b>Name:</b> {teacher.fname}</p>
              <p><b>Email:</b> {teacher.email}</p>
              <p><b>City:</b> {teacher.city}</p>
              <p><b>Gender:</b> {teacher.gender}</p>
            </div>

            <MdDelete
              onClick={() => deleteTeacher(index)}
              className="text-red-600 cursor-pointer text-xl hover:scale-110 transition"
            />
          </div>)
        ))}

      </div>
    </div>
  );
}

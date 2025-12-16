import React from "react";
import { useNavigate } from "react-router-dom";
import { MdDelete } from "react-icons/md";
import { useStudentContext } from "./StudentContext";

export default function Students() {
  const navigate = useNavigate();
  const { students, deleteStudent } = useStudentContext();

  return (
    <div className="text-black p-6 h-full flex flex-col">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-medium">Students</h1>

        <button
          onClick={() => navigate("/students/addstudents")}
          className="bg-blue-500 hover:bg-blue-400 active:scale-95 text-white px-3 py-2 rounded-sm"
        >
          Add Students
        </button>
      </div>

      {/* SCROLLABLE LIST */}
      
      <div className="flex-1 overflow-y-auto flex flex-col gap-3 pr-3 p-5">

        {students.length === 0 ? (
          <p className="text-gray-500 text-center mt-10">
            No students added yet
          </p>
        ) : (
          students.map((student, index) => (
            <div
              key={index}
              className="rounded-sm p-4 flex justify-between shadow-lg items-start"
            >
              <div>

                <p>Name: {student.fname}</p>
                <p>Email: {student.email}</p>
                <p>City: {student.city}</p>
                <p>Gender: {student.gender}</p>
                
              </div>

              <MdDelete
                onClick={() => deleteStudent(index)}
                className="text-red-600 cursor-pointer text-xl hover:scale-110 transition"
              />
            </div>
          ))
        )}

      </div>
    </div>
  );
}

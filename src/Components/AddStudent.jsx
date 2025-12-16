import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStudentContext } from "./StudentContext";
import toast, { Toaster } from "react-hot-toast";

export default function AddStudent() {
  const { addStudent } = useStudentContext();
  const navigate = useNavigate();

  const [fname, setFname] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [gender, setGender] = useState("");
  const [password, setPassword] = useState("");
  const [number, setNumber] = useState("");

  const handleAddStudent = () => {
    if (!fname || !email||!password) {
      toast.error("Please fill in the required fields!");
      return; 
    }

    addStudent({
      fname,
      email,
      city,
      gender,
      password,
      number,
    });

    setFname('')
    setEmail('')
    setCity('')
    setNumber('')
    setPassword('')
    setGender('')

    toast.success("Record added successfully!");
  };

  return (

    <div className="p-10 text-black h-full overflow-y-auto">

      {/* Toast container */}

      <Toaster position="top-right" reverseOrder={false} />

      <div className="flex flex-col gap-6 max-w-4xl">

        <h1 className="text-3xl font-medium">Add Students</h1>

        {/* Full Name */}

        <div className="flex font-medium flex-col gap-2 w-64">

          <label>Full Name</label>

          <input
            className="border-r-3 
            border-r-blue-600
            border-l-3 
            border-l-green-600
            border-t-3
            border-t-yellow-400
            border-b-3
            border-b-gray-600
            rounded-sm px-3 py-2"
            value={fname}
            onChange={(e) => setFname(e.target.value)}
          />
        </div>

        {/* Email, City, Gender */}

        <div className="flex gap-5 font-medium items-end flex-wrap">

          <div className="flex flex-col gap-2 w-64">
            <label>Email</label>
            <input
              className="border-2 border-black rounded-sm px-3 py-2"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="flex flex-col font-medium gap-2 w-64">

            <label>City</label>

            <input
              className="border-2 border-black rounded-sm px-3 py-2"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />

          </div>

          <div className="flex flex-col font-medium gap-2 w-64">

            <label>Gender</label>

            <select
              className="border-2 border-black rounded-sm px-3 py-2"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>

        </div>

        {/* Password & Phone */}

        <div className="flex gap-5 items-end flex-wrap">

          <div className="flex flex-col font-medium gap-2 w-64">

            <label>Password</label>

            <input
              className="border-2 border-black rounded-sm px-3 py-2"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

          </div>

          <div className="flex font-medium flex-col gap-2 w-64">

            <label>Phone Number</label>

            <input
              className="border-2 border-black rounded-sm px-3 py-2"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
            />

          </div>

        </div>

        {/* Buttons */}

        <div className="flex gap-4 mt-4">

          <button
            onClick={handleAddStudent}
            className="px-4 py-2 font-medium text-white bg-blue-500 hover:bg-blue-400 transition active:scale-95 rounded-sm"
          >

            save

          </button>

          <button
            onClick={() => navigate("/students")}
            className="px-4 py-2 font-medium bg-blue-500 hover:bg-blue-400 transition active:scale-95 text-white rounded-sm"
          >
            Back
          </button>

        </div>

      </div>

    </div>
  );
}

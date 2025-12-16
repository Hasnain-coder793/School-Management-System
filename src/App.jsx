import React from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./Components/Sidebar";
import Dashboard from "./Components/Dashboard";
import Teachers from "./Components/Teachers";
import Students from "./Components/Students";
import Biling from "./Components/Biling";
import Exams from "./Components/Exams";
import Setting from "./Components/Setting";
import AddTeacher from "./Components/AddTeacher";
import AddStudent from "./Components/AddStudent";
import { TeacherProvider } from "./Components/TeacherContext";
import { StudentProvider } from "./Components/StudentContext";

export default function App() {
  return (
    <TeacherProvider>
      <StudentProvider>
        <div className="flex h-screen overflow-hidden">
          <Sidebar />

          <div className="flex-1 overflow-hidden">
            <Routes>
              <Route path="/" element={<Dashboard/>} />
              <Route path="/teachers" element={<Teachers/>} />
              <Route path="/teachers/addteacher" element={<AddTeacher />} />
              <Route path="/students" element={<Students/>} />
              <Route path="/students/addstudents" element={<AddStudent />} />
              <Route path="/biling" element={<Biling/>} />
              <Route path="/setting" element={<Setting/>} />
              <Route path="/exam" element={<Exams/>} />
            </Routes>
          </div>
        </div>
      </StudentProvider>
    </TeacherProvider>
  );
}

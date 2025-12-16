import React, { createContext, useContext, useState } from "react";

const TeacherContext = createContext();

export function TeacherProvider({ children }) {
  const [teachers, setTeachers] = useState([]);

  const addTeacher = (teacher) => {
    setTeachers((prev) => [...prev, teacher]);
  };

  const deleteTeacher = (index) => {
    setTeachers((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <TeacherContext.Provider value={{ teachers, addTeacher, deleteTeacher }}>
      {children}
    </TeacherContext.Provider>
  );
}

export const useTeacherContext = () => useContext(TeacherContext);

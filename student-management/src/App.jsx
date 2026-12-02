import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import StudentList from "./pages/StudentList.jsx";
import AddStudent from "./pages/AddStudent.jsx";

const initialStudents = [
  {
    id: 1,
    name: "Magesh",
    age: 21,
    department: "Computer Application",
  },
  {
    id: 2,
    name: "Aravind",
    age: 21,
    department: "Information Technology",
  },
  {
    id: 3,
    name: "Hari",
    age: 21,
    department: "Computer Science",
  },
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [successMessage, setSuccessMessage] = useState("");

  // Update the browser tab title whenever the student list changes
  useEffect(() => {
    document.title = `Student Management System (${students.length} students)`;
  }, [students]);

  // Clear the success message after a few seconds
  useEffect(() => {
    if (!successMessage) return;
    const timer = setTimeout(() => setSuccessMessage(""), 4000);
    return () => clearTimeout(timer);
  }, [successMessage]);

  const addStudent = (student) => {
    const newStudent = { id: Date.now(), ...student };
    setStudents([...students, newStudent]);
    setSuccessMessage(`Student "${student.name}" was added successfully!`);
  };

  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/students"
            element={
              <StudentList students={students} successMessage={successMessage} />
            }
          />
          <Route path="/add" element={<AddStudent onAddStudent={addStudent} />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

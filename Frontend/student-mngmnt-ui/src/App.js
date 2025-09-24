import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate, Link } from "react-router-dom";
import StudentRegister from "./components/StudentRegister";
import StudentDetails from "./components/StudentDetails";
import "./style.css";
import AddCourse from "./components/AddCourse";
import ViewStudents from "./components/ViewStudents";
import FacultyList from "./components/FacultyList";

// Header
function Header() {
  return (
    <header className="app-header">
      <h1>Student Management</h1>
    </header>
  );
}

// Sidebar
function Sidebar() {
  return (
    <aside className="app-sidebar">
      <ul>
        <li><Link to="/dashboard/add-course">Add Course</Link></li>
        <li><Link to="/dashboard/view-students">View Students</Link></li>
        <li><Link to="/dashboard/faculty-list">Faculty List</Link></li>
      </ul>
    </aside>
  );
}

// Dashboard Home (simplified - no Quick Actions)
function DashboardHome({ student }) {
  return (
    <div className="dashboard-layout">
      <Header />
      <Sidebar />
      <div className="details-wrapper">
        <StudentDetails student={student} onLogout={() => alert("Logout")} />
      </div>
      <main className="app-main">
        <h2>Welcome, {student?.username || "Student"} 👋</h2>
        <p>Select an option from the sidebar to get started.</p>
      </main>
    </div>
  );
}

// Register Wrapper
function RegisterWrapper({ onRegister }) {
  const navigate = useNavigate();
  const handleRegister = (formData) => {
    onRegister(formData);
    navigate("/dashboard");
  };
  return <StudentRegister onRegister={handleRegister} />;
}

// Main App
export default function App() {
  const [student, setStudent] = useState(null);

  return (
    <Router>
      <Routes>
        {/* Register */}
        <Route path="/" element={<RegisterWrapper onRegister={setStudent} />} />

        {/* Dashboard Home */}
        <Route path="/dashboard" element={<DashboardHome student={student} />} />

        {/* Individual Pages - No Layout Wrapper */}
        <Route path="/dashboard/add-course" element={<AddCourse student={student} />} />
        <Route path="/dashboard/view-students" element={<ViewStudents student={student} />} />
        <Route path="/dashboard/faculty-list" element={<FacultyList student={student} />} />
      </Routes>
    </Router>
  );
}
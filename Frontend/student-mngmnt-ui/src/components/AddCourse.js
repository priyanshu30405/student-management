import React from "react";
import { Link } from "react-router-dom";

function AddCourse({ student }) {
  return (
    <div className="full-page">
      <header className="page-header-full">
        <h1>Student Management - Add Course</h1>
        <div className="header-actions">
          <Link to="/dashboard" className="back-btn">← Back to Dashboard</Link>
        </div>
      </header>
      
      <main className="page-content">
        <div className="simple-message-full">
          <h2>Here you can add course list</h2>
          <p>This page will contain course addition functionality.</p>
        </div>
      </main>
    </div>
  );
}

export default AddCourse;
import React from "react";
import { Link } from "react-router-dom";

function FacultyList({ student }) {
  return (
    <div className="full-page">
      <header className="page-header-full">
        <h1>Student Management - Faculty List</h1>
        <div className="header-actions">
          <Link to="/dashboard" className="back-btn">← Back to Dashboard</Link>
        </div>
      </header>
      
      <main className="page-content">
        <div className="simple-message-full">
          <h2>Here you can view faculty list</h2>
          <p>This page will contain faculty information functionality.</p>
        </div>
      </main>
    </div>
  );
}

export default FacultyList;
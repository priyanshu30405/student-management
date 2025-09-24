import React from "react";
import { Link, Outlet } from "react-router-dom";

function Layout() {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* Sidebar */}
      <div style={{ width: "250px", background: "#ddd", padding: "20px" }}>
        <h2>Dashboard</h2>
        <ul>
          <li><Link to="add-course">Add Course</Link></li>
          <li><Link to="view-students">View Students</Link></li>
          <li><Link to="faculty-list">Faculty List</Link></li>
        </ul>
      </div>

      {/* Right side changes */}
      <div style={{ flex: 1, padding: "20px" }}>
        <Outlet />
      </div>
    </div>
  );
}

export default Layout;

// StudentDetails.js
import React from "react";
import "../style.css";

export default function StudentDetails({ student, onLogout }) {
  const initials = (name) => {
    if (!name) return "S";
    const parts = name.trim().split(" ");
    return (parts[0][0] || "S") + (parts[1] ? parts[1][0] : "");
  };

  return (
    <aside className="details-panel v3" aria-label="Student details">
      <button className="dp-logout-abs" onClick={onLogout}>
        Logout
      </button>

      <div className="dp-header">
        <div className="dp-avatar">{initials(student?.username)}</div>
        <div className="dp-meta">
          <div className="dp-name">{student?.username || "Student"}</div>
          <div className="dp-sub">{student?.studentClass || "—"}</div>
        </div>
      </div>

      <div className="dp-divider" />

      <div className="dp-body">
        <div className="dp-row">
          <div className="dp-label">Email</div>
          <div className="dp-value">{student?.email || "—"}</div>
        </div>
        <div className="dp-row">
          <div className="dp-label">Phone</div>
          <div className="dp-value">{student?.phone || "—"}</div>
        </div>
        <div className="dp-row">
          <div className="dp-label">Roll</div>
          <div className="dp-value">{student?.roll || "—"}</div>
        </div>
        <div className="dp-row">
          <div className="dp-label">Class</div>
          <div className="dp-value">{student?.studentClass || "—"}</div>
        </div>
      </div>
    </aside>
  );
}
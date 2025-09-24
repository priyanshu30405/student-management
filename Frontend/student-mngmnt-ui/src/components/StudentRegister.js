// StudentRegister.js
import React, { useState } from "react";
import "../style.css";

export default function StudentRegister({ onRegister }) {
  const [form, setForm] = useState({
    email: "",
    username: "",
    password: "",
    phone: "",
    roll: "",
    studentClass: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.username || !form.password || !form.email) {
      setMsg("Please fill in all required fields.");
      return;
    }
    onRegister(form);
  };

  return (
    <div className="page">
      <div className="card">
        <h2 className="card-title">Student Register</h2>
        <form onSubmit={handleSubmit} className="form">
          <label className="label">Email</label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            type="email"
            className="input"
            placeholder="Enter email"
            required
          />
          <label className="label">Username</label>
          <input
            name="username"
            value={form.username}
            onChange={handleChange}
            type="text"
            className="input"
            placeholder="Enter username"
            required
          />
          <label className="label">Password</label>
          <div className="password-row">
            <input
              name="password"
              value={form.password}
              onChange={handleChange}
              type={showPassword ? "text" : "password"}
              className="input"
              placeholder="Enter password"
              required
            />
            <button
              type="button"
              className="show"
              onClick={() => setShowPassword((s) => !s)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <label className="label">Phone Number</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            type="tel"
            className="input"
            placeholder="Enter phone number"
          />
          <label className="label">Roll Number</label>
          <input
            name="roll"
            value={form.roll}
            onChange={handleChange}
            type="text"
            className="input"
            placeholder="Enter roll number"
          />
          <label className="label">Class</label>
          <input
            name="studentClass"
            value={form.studentClass}
            onChange={handleChange}
            type="text"
            className="input"
            placeholder="Enter class"
          />
          {msg && <div className="msg">{msg}</div>}
          <button className="btn primary" type="submit">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
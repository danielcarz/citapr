import React from 'react';
import '../../styles/CALENDAR/Navbar.css';

export const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h1 className="logo">CitaPro</h1>
        <ul className="nav-links">
          <li><a href="/dashboard">Home</a></li>
          <li><a href="/appointments">Appointments</a></li>
          <li><a href="/doctors">Doctors</a></li>
          <li><a href="/specialties">Specialties</a></li>
          <li><a href="/payments">Payments</a></li>
          <li><a href="/records">Medical Records</a></li>
        </ul>
      </div>

      <div className="navbar-right">
        <button className="lang-btn">EN</button>
        <div className="icon notification">🔔</div>
        <div className="icon profile">👤</div>
        <button className="logout-btn">Logout</button>
      </div>
    </nav>
  );
};

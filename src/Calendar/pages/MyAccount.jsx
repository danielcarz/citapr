import React from 'react';
import '../../styles/CALENDAR/MyAccount.css';

export const MyAccount = () => {
  return (
    <div className="account-container">
      <div className="sidebar">
        <div className="user-info">
          <div className="avatar"></div>
          <div className="user-details">
            <p className="user-name">Ana Morales</p>
            <p className="user-role">Personal Picton</p>
          </div>
        </div>
        <div className="sidebar-item">
          <p className="item-title">Edit Profile</p>
          <p className="item-subtitle">Medical Picture</p>
        </div>
        <button className="logout-btn">Log Out</button>
      </div>

      <div className="main-panel">
        <h1 className="panel-title">My Account</h1>
        <button className="edit-btn">Edit Profile</button>

        <div className="card-grid">
          <div className="card">
            <p className="card-title">Edit Profile</p>
            <p className="card-subtitle">Medical History</p>
          </div>
          <div className="card">
            <p className="card-title">Account Menu</p>
            <p className="card-subtitle">Appointment History</p>
          </div>
          <div className="card">
            <p className="card-title">Medical History</p>
            <p className="card-subtitle">Payment History</p>
          </div>
          <div className="card">
            <p className="card-title">Payment & Insurance</p>
            <p className="card-subtitle">Credit Card</p>
          </div>
          <div className="card">
            <p className="card-title">Payment & Insurance</p>
            <p className="card-subtitle">Credit Icon</p>
          </div>
          <div className="card">
            <p className="card-title">Settings</p>
            <p className="card-subtitle">Credit Icon</p>
          </div>
        </div>

        <button className="logout-btn-bottom">Log Out</button>
      </div>
    </div>
  );
};

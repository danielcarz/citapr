import React from 'react';
import '../../styles/CALENDAR/SelectEspecialty.css';

const specialties = [
  { title: 'Pediatra', icon: '👩‍⚕️' },
  { title: 'Cirujano', icon: '🩺' },
  { title: 'Médico General', icon: '👨‍⚕️' },
  { title: 'Oftalmólogo', icon: '🕶️' },
  { title: 'Optometrista', icon: '👁️' },
  { title: 'Oculista', icon: '👀' },
];

export const SelectSpecialty = () => {

  return (
    <div className="specialty-page">
      <div className="navbar">
        <h2 className="logo">CITAPRO</h2>
        <div className="navbar-right">
          <span>Contacts</span>
          <button className="lang-btn">EN/ES</button>
        </div>
      </div>

      <div className="specialty-content">
        <div className="step-circle">1</div>
        <h1 className="title">Select a Specialty</h1>

        <div className="card-grid">
          {specialties.map((item, index) => (
            <div className="specialty-card" key={index}>
              <div className="card-icon">{item.icon}</div>
              <div className="card-title">{item.title}</div>
              <div className="card-divider" />
            </div>
          ))}

          <div className="specialty-card long-text">
            <h3>Select a Specialty</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            <button className="select-btn">Select One</button>
          </div>

          <div className="specialty-card long-text">
            <h3>Select the Specialty</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            <button className="select-btn">Select Here</button>
          </div>
        </div>
      </div>
    </div>
  );
};

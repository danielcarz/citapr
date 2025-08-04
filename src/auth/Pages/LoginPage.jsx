import React from 'react';

import '../../styles/auth/Login.css';


export const Login = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Navegación o lógica de autenticación aquí
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">CitaPro</h1>

        <p>Cita Pro aplicacion para agendar citas medicas <b>por favor ingrese seccion</b></p>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input type="text" placeholder="Username/Email" required />
          </div>
          <div className="input-group">
            <input type="password" placeholder="Password" required />
          </div>

          <button type="submit" className="login-button">Log in</button>
        </form>

        <div className="forgot-password">Forgot Password?</div>
        <div className="forgot-password-secondary">Forgot Password?</div>
      </div>
    </div>
  );
};


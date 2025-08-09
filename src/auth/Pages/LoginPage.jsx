// src/auth/Pages/LoginPage.jsx
import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../../styles/auth/Login.css'

export const Login = () => {
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    // Aquí validarías credenciales reales. Por ahora "fake login":
    localStorage.setItem('auth', 'true')
    navigate('/home', { replace: true })
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">CitaPro</h1>

        <p>
          Cita Pro aplicación para agendar citas médicas
          <b> — por favor inicie sesión</b>
        </p>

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
  )
}

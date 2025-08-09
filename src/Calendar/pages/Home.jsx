// src/Calendar/pages/Home.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/CALENDAR/Home.css';

export const Home = () => {
  // Obtener el nombre del usuario desde localStorage, con valor por defecto
  const username = localStorage.getItem('username') || 'Usuario';
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="container">
        <section className="welcome">
          <h2>Bienvenido, {username} 👋</h2>
          <p>Tu salud, organizada desde un solo lugar.</p>
        </section>

        <section className="next-appointment card">
          <h3>📅 Próxima Cita</h3>
          <p><strong>Fecha:</strong> 4 de Agosto, 3:00 PM</p>
          <p><strong>Médico:</strong> Dra. Gómez (Pediatra)</p>
          <button type="button">Ver Detalles</button>
        </section>

        <section className="quick-actions">
          <div
            className="card"
            onClick={() => navigate('/selectspecialty')}
            style={{ cursor: 'pointer' }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') navigate('/selectspecialty');
            }}
          >
            ➕<br />Agendar Cita
          </div>

          <div className="card">📄<br />Historial Médico</div>
          <div className="card">👨‍⚕️<br />Doctores</div>
          <div className="card">💳<br />Pagos</div>
          <div className="card">📞<br />Soporte</div>
        </section>

        <section className="summary card">
          <h3>📈 Resumen</h3>
          <ul>
            <li>3 citas agendadas este mes</li>
            <li>Último doctor: Dr. Fernández (Pediatría)</li>
            <li>Estado de cuenta: <span className="paid">Pagado</span></li>
          </ul>
        </section>

        <section className="notifications card">
          <h3>🔔 Notificaciones</h3>
          <ul>
            <li>Tu cita con la Dra. Gómez está confirmada para mañana</li>
            <li>Tu resumen médico fue actualizado</li>
          </ul>
        </section>

        <section className="news card">
          <h3>🩺 Consejos de Salud</h3>
          <p>Recuerda hidratarte y dormir bien. ¡Tu salud es lo primero!</p>
        </section>
      </div>
    </div>
  );
}; 

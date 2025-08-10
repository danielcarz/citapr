// src/Calendar/pages/Home.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/CALENDAR/Home.css';

export const Home = () => {
  const username = localStorage.getItem('username') || 'Usuario';
  const navigate = useNavigate();

  const handleKeyNav = (e, path) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      navigate(path);
    }
  };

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
          <p><strong>Médico:</strong> Dra. Gómez (Pediatría)</p>
          <button type="button">Ver Detalles</button>
        </section>

        <section className="quick-actions">
          <div
            className="card"
            role="button"
            tabIndex={0}
            onClick={() => navigate('/selectspecialty')}
            onKeyDown={(e) => handleKeyNav(e, '/selectspecialty')}
            style={{ cursor: 'pointer' }}
          >
            ➕<br />Agendar Cita
          </div>

          <div
            className="card"
            role="button"
            tabIndex={0}
            onClick={() => navigate('/records')}
            onKeyDown={(e) => handleKeyNav(e, '/records')}
            style={{ cursor: 'pointer' }}
          >
            📄<br />Historial Médico
          </div>

          <div
            className="card"
            role="button"
            tabIndex={0}
            onClick={() => navigate('/doctors')}
            onKeyDown={(e) => handleKeyNav(e, '/doctors')}
            style={{ cursor: 'pointer' }}
          >
            👨‍⚕️<br />Doctores
          </div>

          <div
            className="card"
            role="button"
            tabIndex={0}
            onClick={() => navigate('/payments')}
            onKeyDown={(e) => handleKeyNav(e, '/payments')}
            style={{ cursor: 'pointer' }}
          >
            💳<br />Pagos
          </div>

          <div
            className="card"
            role="button"
            tabIndex={0}
            onClick={() => navigate('/support')}
            onKeyDown={(e) => handleKeyNav(e, '/support')}
            style={{ cursor: 'pointer' }}
          >
            📞<br />Soporte
          </div>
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

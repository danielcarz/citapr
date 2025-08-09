
import React from "react";
import "../../styles/CALENDAR/DoctorsStyles.css"; // 

/**
 * Props:
 * - doctors: Array<{ id, name, specialty, location, photo? }>
 */
export  function Doctors ({ doctors = [] }) {
  // Lista mínima para mostrar si no envías props 
  const data = doctors.length
    ? doctors
    : [
        { id: 1, name: "Dra. Camila Gómez", specialty: "Medicina General", location: "Clínica Norte" },
        { id: 2, name: "Dr. Juan Pérez",   specialty: "Dermatología",      location: "Centro Salud Sur" },
        { id: 3, name: "Dra. Ana Ruiz",    specialty: "Pediatría",         location: "Clínica Central" },
        { id: 4, name: "Dr. Luis Mora",    specialty: "Cardiología",       location: "Hospital Regional" },
      ];

  const specialties = [...new Set(data.map(d => d.specialty))];

  return (
    <main className="drs-page">
      <header className="drs-header">
        <h1 className="drs-brand">CitaPro</h1>
        <p className="drs-sub">Doctores disponibles y especialidades</p>
      </header>

      <section className="drs-layout">
        <aside className="drs-aside">
          <h2 className="drs-aside-title">Especialidades</h2>
          <ul className="drs-spec-list">
            {specialties.map((sp, i) => (
              <li key={i} className="drs-spec-item">{sp}</li>
            ))}
          </ul>
        </aside>

        <section className="drs-grid" aria-label="Doctores disponibles">
          {data.map(d => (
            <article key={d.id} className="drs-card">
              <div className="drs-avatar" aria-hidden="true">
                {/* Si tienes foto: usa <img src={d.photo} alt={`Foto de ${d.name}`} /> */}
                <span className="drs-initials">
                  {d.name.split(" ").map(w => w[0]).join("").slice(0,2)}
                </span>
              </div>
              <div className="drs-info">
                <h3 className="drs-name">{d.name}</h3>
                <p className="drs-spec">{d.specialty}</p>
                <p className="drs-loc">{d.location}</p>
              </div>
              <div className="drs-actions">
                <button className="drs-btn">Ver disponibilidad</button>
              </div>
            </article>
          ))}
        </section>
      </section>
    </main>
  );
}

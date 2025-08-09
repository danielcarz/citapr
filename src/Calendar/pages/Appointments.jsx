import React, { useMemo } from "react";
import "../../styles/CALENDAR/AppointmentsStyles.css"; // CSS normal (no exporta 'styles')

// ---- Utilidades ----
const formatDate = (iso) => {
  try {
    const d = new Date(iso);
    return new Intl.DateTimeFormat("es-CO", {
      dateStyle: "full",
      timeStyle: "short",
    }).format(d);
  } catch {
    return iso;
  }
};

const getNextAppointment = (appointments = []) => {

  const now = new Date();
  
  return appointments
    .map((a) => ({ ...a, _date: new Date(a.datetime) }))
    .filter((a) => a._date >= now)
    .sort((a, b) => a._date - b._date)[0];
};

// ---- Componente ----
export const Appointments = ({

  userName = "Usuario",
  appointments = [],

  onNewAppointment = () => {},} ) => {

  const nextAppointment = useMemo( () => getNextAppointment(appointments), [appointments] );

  const username = localStorage.getItem('username') || 'Usuario';

  return (

    <main className="appointments-container">

        {/* Encabezado */}
        <header className="appointments-header">

            <h1 className="appointments-appName">CitaPro</h1>
            <p className="appointments-greeting"> Hola, <strong>{username} </strong> </p>

        </header>

        {/* Próxima cita */}
        <section className="appointments-section">

                <h2 className="appointments-sectionTitle">Tu próxima cita</h2>

                {
                    nextAppointment 
                        
                        ? 
                            (

                                <p className="appointments-appointmentText">
                                    {formatDate(nextAppointment.datetime)} · {nextAppointment.location} ·{" "}
                                    {nextAppointment.specialty} con {nextAppointment.doctor}
                                </p>
                            )
                            
                        : 
                            (
                                <p className="appointments-noAppointments">
                                    No hay citas médicas agendadas
                                </p>
                            )
                
                }
        </section>

        {/* Botón agendar */}
        <section className="appointments-section">

                <button className="appointments-button" onClick={onNewAppointment}>
                Agendar nueva cita
                </button>

        </section>

        {/* Mensaje de salud */}
        <section className="appointments-section">

            <h3 className="appointments-sectionTitle">Mensaje de salud</h3>

            <p className="appointments-healthMessage">
                Recuerda cuidar tu bienestar: mantén una buena hidratación, descansa
                lo suficiente y agenda tus controles a tiempo. ¡Estamos para
                ayudarte!
            </p>

        </section>

    </main>
  );
};

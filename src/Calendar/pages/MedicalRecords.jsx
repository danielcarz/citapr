import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import '../../styles/CALENDAR/MedicalRecords.css'


const mockData = [
  {
    id: 'apt-001',
    datetime: '2025-08-01T15:00:00-05:00',
    doctor: 'Dra. Gómez',
    specialty: 'Pediatría',
    mode: 'Presencial',
    status: 'Completada',
    notes: 'Control general',
  },
  {
    id: 'apt-002',
    datetime: '2025-07-22T10:30:00-05:00',
    doctor: 'Dr. Fernández',
    specialty: 'Cardiología',
    mode: 'Videollamada',
    status: 'Cancelada',
    notes: 'Chequeo post tratamiento',
  },
  {
    id: 'apt-003',
    datetime: '2025-06-29T16:15:00-05:00',
    doctor: 'Dra. Silva',
    specialty: 'Dermatología',
    mode: 'Presencial',
    status: 'Completada',
    notes: 'Irritación cutánea',
  },
];

const fmtDate = (iso) => {
  try {
    return new Intl.DateTimeFormat('es-CO', {
      dateStyle: 'full',
      timeStyle: 'short',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
};

export const MedicalRecords = () => {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [order, setOrder] = useState('desc'); // 'asc' | 'desc'
  const [data] = useState(mockData);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    let list = data.filter(
      (a) =>
        a.doctor.toLowerCase().includes(query) ||
        a.specialty.toLowerCase().includes(query) ||
        a.status.toLowerCase().includes(query)
    );

    list.sort((a, b) => {
      const da = new Date(a.datetime).getTime();
      const db = new Date(b.datetime).getTime();
      return order === 'asc' ? da - db : db - da;
    });

    return list;
  }, [q, order, data]);

  const onRowClick = (id) => navigate(`/appointments/${id}`);

  return (
    <div className="mr-page">
      <header className="mr-header">
        <div className="mr-title">
          <h2>Historial Médico</h2>
          <p className="mr-subtitle">Consulta todas tus citas y registros importantes.</p>
        </div>

        <div className="mr-tools" role="search">
          <input
            type="search"
            placeholder="Buscar por médico, especialidad o estado…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Buscar en el historial"
          />
          <select
            value={order}
            onChange={(e) => setOrder(e.target.value)}
            aria-label="Ordenar por fecha"
          >
            <option value="desc">Más recientes primero</option>
            <option value="asc">Más antiguas primero</option>
          </select>
        </div>
      </header>

      {filtered.length === 0 ? (
        <section className="mr-empty" aria-live="polite">
          <div className="mr-empty-illustration" aria-hidden>📭</div>
          <h3>No hay registros para mostrar</h3>
          <p>Prueba ajustando tu búsqueda o agenda una nueva cita.</p>
          <button type="button" className="mr-btn" onClick={() => navigate('/selectspecialty')}>
            ➕ Agendar cita
          </button>
        </section>
      ) : (
        <section className="mr-table-wrap">
          {/* Contenedor con overflow-x para móviles */}
          <div className="mr-table-scroll">
            <table className="mr-table">
              <caption className="sr-only">
                Tabla de historial médico con fecha, médico, especialidad, modalidad y estado
              </caption>
              <thead>
                <tr>
                  <th scope="col">Fecha</th>
                  <th scope="col">Médico</th>
                  <th scope="col">Especialidad</th>
                  <th scope="col">Modalidad</th>
                  <th scope="col">Estado</th>
                  <th scope="col">Notas</th>
                  <th scope="col" className="mr-col-actions">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((row) => (
                  <tr key={row.id} onClick={() => onRowClick(row.id)} className="mr-row">
                    <td>{fmtDate(row.datetime)}</td>
                    <td>{row.doctor}</td>
                    <td>{row.specialty}</td>
                    <td>{row.mode}</td>
                    <td>
                      <span className={`mr-badge ${row.status.toLowerCase()}`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="mr-notes">{row.notes}</td>
                    <td className="mr-actions" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        className="mr-btn mr-secondary"
                        onClick={() => navigate(`/appointments/${row.id}`)}
                        aria-label={`Ver detalles de la cita ${row.id}`}
                      >
                        Ver
                      </button>
                      <button
                        type="button"
                        className="mr-btn mr-ghost"
                        onClick={() => alert('Descargando PDF…')}
                      >
                        PDF
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};

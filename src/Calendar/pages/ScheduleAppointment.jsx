import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/CALENDAR/ScheduleAppointment.css';

const SPECIALTIES = [
  { id: 'ped', name: 'Pediatría' },
  { id: 'car', name: 'Cardiología' },
  { id: 'der', name: 'Dermatología' },
  { id: 'oft', name: 'Oftalmología' },
];

const DOCTORS = [
  { id: 'gomez', name: 'Dra. Gómez', specialty: 'ped' },
  { id: 'fernandez', name: 'Dr. Fernández', specialty: 'car' },
  { id: 'silva', name: 'Dra. Silva', specialty: 'der' },
  { id: 'rojas', name: 'Dr. Rojas', specialty: 'oft' },
];

const TIME_SLOTS = [
  '08:00', '08:30', '09:00', '09:30',
  '10:00', '10:30', '11:00', '11:30',
  '14:00', '14:30', '15:00', '15:30',
];

const fmt = new Intl.DateTimeFormat('es-CO', { dateStyle: 'full' });

export const ScheduleAppointment = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    specialty: '',
    doctor: '',
    date: '',
    time: '',
    mode: 'Presencial',   // Presencial | Videollamada
    notes: '',
  });
  const [touched, setTouched] = useState({});
  const [saving, setSaving] = useState(false);

  // Doctores filtrados por especialidad
  const doctorsBySpecialty = useMemo(
    () => DOCTORS.filter(d => !form.specialty || d.specialty === form.specialty),
    [form.specialty]
  );

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => {
      // si cambia la especialidad y el doctor ya no coincide, resetea doctor
      if (name === 'specialty' && prev.doctor) {
        const stillValid = DOCTORS.find(d => d.id === prev.doctor && d.specialty === value);
        return { ...prev, specialty: value, doctor: stillValid ? prev.doctor : '' };
      }
      return { ...prev, [name]: value };
    });
  };

  const markTouched = (e) => setTouched(prev => ({ ...prev, [e.target.name]: true }));

  // Validación mínima (requeridos)
  const errors = {
    specialty: !form.specialty ? 'Seleccione una especialidad' : '',
    doctor: !form.doctor ? 'Seleccione un médico' : '',
    date: !form.date ? 'Seleccione una fecha' : '',
    time: !form.time ? 'Seleccione una hora' : '',
  };
  const isInvalid = (field) => touched[field] && !!errors[field];
  const formValid = Object.values(errors).every((x) => x === '');

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ specialty: true, doctor: true, date: true, time: true });

    if (!formValid) return;

    setSaving(true);
    // Construir el objeto cita
    const id = `apt-${Date.now()}`;
    const datetimeISO = `${form.date}T${form.time}:00`;
    const doctorObj = DOCTORS.find(d => d.id === form.doctor);
    const specialtyObj = SPECIALTIES.find(s => s.id === form.specialty);

    const newAppointment = {
      id,
      datetime: datetimeISO,
      doctor: doctorObj?.name || '',
      specialty: specialtyObj?.name || '',
      mode: form.mode,
      status: 'Pendiente',
      notes: form.notes || '',
    };

    // Guardar en localStorage (append)
    const prev = JSON.parse(localStorage.getItem('appointments') || '[]');
    localStorage.setItem('appointments', JSON.stringify([...prev, newAppointment]));

    // Navegar a “appointments” o “records”
    setTimeout(() => {
      setSaving(false);
      navigate('/appointments', { replace: true, state: { created: id } });
    }, 500);
  };

  return (
    <div className="sa-page">
      <header className="sa-header">
        <h2>Agendar Cita</h2>
        <p className="sa-sub">Elige especialidad, médico, fecha y horario.</p>
      </header>

      <form className="sa-form" onSubmit={handleSubmit} noValidate>
        {/* Especialidad */}
        <div className="sa-field">
          <label htmlFor="specialty">Especialidad <span aria-hidden="true">*</span></label>
          <select
            id="specialty"
            name="specialty"
            value={form.specialty}
            onChange={onChange}
            onBlur={markTouched}
            required
            aria-invalid={isInvalid('specialty')}
            aria-describedby={isInvalid('specialty') ? 'err-specialty' : undefined}
          >
            <option value="">Selecciona una opción</option>
            {SPECIALTIES.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
          {isInvalid('specialty') && <div id="err-specialty" className="sa-error">{errors.specialty}</div>}
        </div>

        {/* Médico */}
        <div className="sa-field">
          <label htmlFor="doctor">Médico <span aria-hidden="true">*</span></label>
          <select
            id="doctor"
            name="doctor"
            value={form.doctor}
            onChange={onChange}
            onBlur={markTouched}
            required
            disabled={!form.specialty}
            aria-invalid={isInvalid('doctor')}
            aria-describedby={isInvalid('doctor') ? 'err-doctor' : undefined}
          >
            <option value="">{form.specialty ? 'Selecciona un médico' : 'Primero elige especialidad'}</option>
            {doctorsBySpecialty.map(d => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
          {isInvalid('doctor') && <div id="err-doctor" className="sa-error">{errors.doctor}</div>}
        </div>

        {/* Fecha */}
        <div className="sa-field">
          <label htmlFor="date">Fecha <span aria-hidden="true">*</span></label>
          <input
            id="date"
            name="date"
            type="date"
            value={form.date}
            onChange={onChange}
            onBlur={markTouched}
            required
            aria-invalid={isInvalid('date')}
            aria-describedby={isInvalid('date') ? 'err-date' : undefined}
          />
          {isInvalid('date') && <div id="err-date" className="sa-error">{errors.date}</div>}
        </div>

        {/* Hora */}
        <div className="sa-field">
          <label>Hora <span aria-hidden="true">*</span></label>
          <div className="sa-slots" role="group" aria-label="Selecciona un horario">
            {TIME_SLOTS.map((t) => (
              <button
                type="button"
                key={t}
                className={`sa-slot ${form.time === t ? 'active' : ''}`}
                onClick={() => setForm(prev => ({ ...prev, time: t }))}
                aria-pressed={form.time === t}
              >
                {t}
              </button>
            ))}
          </div>
          {isInvalid('time') && <div className="sa-error">{errors.time}</div>}
        </div>

        {/* Modalidad */}
        <div className="sa-field">
          <label htmlFor="mode">Modalidad</label>
          <select id="mode" name="mode" value={form.mode} onChange={onChange}>
            <option>Presencial</option>
            <option>Videollamada</option>
          </select>
        </div>

        {/* Notas */}
        <div className="sa-field">
          <label htmlFor="notes">Notas (opcional)</label>
          <textarea
            id="notes"
            name="notes"
            rows={3}
            maxLength={300}
            placeholder="Motivo de la consulta, síntomas, etc."
            value={form.notes}
            onChange={onChange}
          />
        </div>

        {/* Resumen rápido */}
        <div className="sa-review">
          <h4>Resumen</h4>
          <ul>
            <li><strong>Fecha:</strong> {form.date ? fmt.format(new Date(`${form.date}T00:00:00`)) : '—'}</li>
            <li><strong>Hora:</strong> {form.time || '—'}</li>
            <li><strong>Especialidad:</strong> {SPECIALTIES.find(s => s.id === form.specialty)?.name || '—'}</li>
            <li><strong>Médico:</strong> {DOCTORS.find(d => d.id === form.doctor)?.name || '—'}</li>
            <li><strong>Modalidad:</strong> {form.mode}</li>
          </ul>
        </div>

        <div className="sa-actions">
          <button
            type="submit"
            className="sa-btn"
            disabled={saving}
            aria-busy={saving}
          >
            {saving ? 'Guardando…' : 'Confirmar Cita'}
          </button>
          <button
            type="button"
            className="sa-btn sa-ghost"
            onClick={() => navigate(-1)}
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

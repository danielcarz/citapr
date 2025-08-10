// src/Router/AppRouter.jsx
import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

import { Login } from '../auth/Pages/LoginPage.jsx'
import { CalendarPage } from '../Calendar/pages/CalendarPages'
import { MyAccount } from '../Calendar/pages/MyAccount.jsx'
import { SelectSpecialty } from '../Calendar/pages/SelectEspecialty.jsx'
import { Navbar } from '../Calendar/pages/Navbar.jsx'
import { Home } from '../Calendar/pages/Home.jsx'
import { Appointments } from '../Calendar/pages/Appointments.jsx'
import { Doctors } from '../Calendar/pages/Doctors.jsx'
import { MedicalRecords } from '../Calendar/pages/MedicalRecords.jsx'
import { ScheduleAppointment } from '../Calendar/pages/ScheduleAppointment.jsx'

// Chequeo súper simple usando localStorage (sin context)
const isAuthenticated = () => localStorage.getItem('auth') === 'true'

const ProtectedRoute = ({ children }) => {
  return isAuthenticated() ? children : <Navigate to="/auth" replace />
}

export const AppRouter = () => {
  return (
    <div>
      {isAuthenticated() && <Navbar />}

      <Routes>
        {/* Público */}
        <Route path="/auth" element={<Login />} />

        {/* Privado */}
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/selectspecialty"
          element={
            <ProtectedRoute>
              <SelectSpecialty />
            </ProtectedRoute>
          }
        />

        <Route
          path="/calendar"
          element={
            <ProtectedRoute>
              <CalendarPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/myaccount"
          element={
            <ProtectedRoute>
              <MyAccount />
            </ProtectedRoute>
          }
        />

        <Route
          path="/appointments"
          element={
            <ProtectedRoute>
              <Appointments />
            </ProtectedRoute>
          }
        />

        <Route
          path="/doctors"
          element={
            <ProtectedRoute>
              <Doctors />
            </ProtectedRoute>
          }
        />

        <Route
          path="/records"   
            element={
                <ProtectedRoute>
                    <MedicalRecords />
                </ProtectedRoute>
                }
        />

        <Route
          path="/appointments"
            element={
                <ProtectedRoute>
                    <Appointments />
                </ProtectedRoute>
            }
        />

        <Route
          path="/scheduleappointment"
            element={
                <ProtectedRoute>
                    <ScheduleAppointment />
                </ProtectedRoute>
            }
        />

        {/* Redirecciones por defecto */}
        <Route path="/" element={<Navigate to={isAuthenticated() ? "/home" : "/auth"} replace />} />
        <Route path="/*" element={<Navigate to="/auth" replace />} />
      </Routes>
    </div>
  )
}

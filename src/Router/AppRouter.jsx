import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import { Login } from '../auth/Pages/LoginPage.jsx';
import { CalendarPage } from '../Calendar/pages/CalendarPages';
import { MyAccount } from '../Calendar/pages/MyAccount.jsx';
import { SelectSpecialty } from '../Calendar/pages/SelectEspecialty.jsx';
import { Navbar } from '../Calendar/pages/Navbar.jsx';
import { Home } from '../Calendar/pages/Home.jsx';
import { Appointments } from '../Calendar/pages/Appointments.jsx';
import { Doctors } from '../Calendar/pages/Doctors.jsx';





// Example pages/components

export const AppRouter = () => {

        const authenticated = "not-authenticated"; // Example authentication state

    return (


        <div>

            <Navbar></Navbar>

            <Routes>

                {

                    (authenticated === "-authenticated") 

                        ?  <Route path="/auth" element={ <Login/> } />
                        :  <Route path="/home" element={ <Home></Home>} />
                    

                }

                <Route path="/selectspecialty" element={ <SelectSpecialty></SelectSpecialty> } />
            

                {/* Redirección por defecto */}

            <Route path="/*" element={<Navigate to="/auth" />} />

            <Route path="/calendar" element={<CalendarPage />} />

            <Route path="/myaccount" element={<MyAccount />} />

            <Route path="/appointments" element={<Appointments />} /> 

            <Route path="/doctors" element={<Doctors />} />            
            
            
            </Routes>


        </div>
   

    );
    
};


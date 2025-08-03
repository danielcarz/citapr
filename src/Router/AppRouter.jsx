import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import { LoginPage } from '../auth/Pages/LoginPage';
import { CalendarPage } from '../Calendar/pages/CalendarPages';




// Example pages/components

export const AppRouter = () => (
   
        <Routes>

            <Route path="/auth" element={ <LoginPage/> } />
            <Route path="/calendar" element={ <CalendarPage/> } />

               {/* Redirección por defecto */}

           <Route path="/*" element={<Navigate to="/auth" />} />
          
          
          
        </Routes>
    
);


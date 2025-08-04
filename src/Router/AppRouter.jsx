import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import { Login } from '../auth/Pages/LoginPage.jsx';
import { CalendarPage } from '../Calendar/pages/CalendarPages';
import { MyAccount } from '../Calendar/pages/MyAccount.jsx';




// Example pages/components

export const AppRouter = () => {

        const authenticated = "not-authenticated"; // Example authentication state

    return (
   
        <Routes>

            {

                (authenticated === "-authenticated") 

                    ?  <Route path="/auth" element={ <Login/> } />
                    :  <Route path="/calendar" element={ <MyAccount></MyAccount>} />
                  

            }

          
           

               {/* Redirección por defecto */}

           <Route path="/*" element={<Navigate to="/auth" />} />
          
          
          
        </Routes>

    );
    
};


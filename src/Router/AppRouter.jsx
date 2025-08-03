import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { LoginPage } from '../auth/Pages/LoginPage';




// Example pages/components

export const AppRouter = () => (
   
        <Routes>

            <Route path="/auth" element={ <LoginPage/> } />
          
          
        </Routes>
    
);


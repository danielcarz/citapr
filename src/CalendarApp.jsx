import React from 'react';

import {BrowserRouter} from 'react-router-dom';

import { AppRouter } from './Router/AppRouter.jsx';


export const CalendarApp = () => {

    return (
        <BrowserRouter>

            <AppRouter />

        </BrowserRouter>
       
    );
};


import React from 'react';

import {localizer} from '../../Helpers/';

import { Calendar } from 'react-big-calendar';

import { addHours } from 'date-fns';

import 'react-big-calendar/lib/css/react-big-calendar.css'




const events = [{

    tittle: 'Doctor Appointment',
    start: new Date(),
    end: addHours( new Date(), 1 ),
    bgColor: '#fafafa',
    user: {
        _id: '123',
        name: 'John Doe',
        
    }
}]

export const CalendarPage = () => {
    return (
        
         <div>

            <Calendar
                localizer={localizer}
                events={ events }
                startAccessor="start"
                endAccessor="end"
                style={{ height: 500 }}
            />
        </div>
    );
};


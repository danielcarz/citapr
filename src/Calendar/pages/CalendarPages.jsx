import React, { useState } from 'react';
import { Calendar } from 'react-big-calendar';
import { addHours } from 'date-fns';
import { localizer, getMessageEs } from '../../Helpers/';

import { CalendarEvents } from '../Components/CalendarEvents.jsx';
import { CalendarModal } from '../Components/CalendarModal.jsx';

import 'react-big-calendar/lib/css/react-big-calendar.css';


const events = [{
  title: 'Doctor Appointment',
  start: new Date(),
  end: addHours(new Date(), 1),
  bgColor: '#fafafa',
  user: { _id: '123', name: 'John Doe' }
}];

export const CalendarPage = (  ) => {

   const [currentView, setCurrentView] = useState(
    () => localStorage.getItem('lastView') || 'month');


  const onDoubleClick = (e) => {
    console.log({ doubleClick: e });  
  }


  const onViewChanged = (view) => {
    setCurrentView(view);
    localStorage.setItem('lastView', view);
  };

  const eventsStyleGetter = () => ({
    style: {
      backgroundColor: '#347CF7',
      borderRadius: '0px',
      opacity: 0.8,
      display: 'block',
      color: 'black',
      border: '0px',
    }
  });

  return (
    <div>
      <Calendar
        culture='es' 
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 500 }}
        messages={getMessageEs()}
        eventPropGetter={eventsStyleGetter}
        views={['month', 'week', 'day', 'agenda']}
        view={currentView}
        defaultView={'month'}
        components={

            { event: CalendarEvents }
        }

        onDoubleClickEvent={ onDoubleClick }
        onView={ onViewChanged }
      />

      <CalendarModal />

    </div>
  );
};

import React from 'react';
import { Calendar as BigCalendar, dateFnsLocalizer } from 'react-big-calendar';
import format from '../../node_modules/date-fns/format';
import parse from '../../node_modules/date-fns/parse';
import startOfWeek from '../../node_modules/date-fns/startOfWeek';
import getDay from '../../node_modules/date-fns/getDay';
import enUS from 'date-fns/locale/en-US';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const locales = {
  'en-US': enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

interface AdminCalendarProps {
  tasks: any[];
  tickets: any[];
}

export default function AdminCalendar({ tasks, tickets }: AdminCalendarProps) {
  const events = [
    ...tasks.map(task => ({
      id: task.id,
      title: `Task: ${task.title} - ${task.maintenanceType}`,
      start: new Date(`${task.date}T${task.startTime}`),
      end: new Date(`${task.date}T${task.endTime}`),
      resource: { ...task, type: 'task' },
    })),
    ...tickets
      .filter(ticket => ticket.status === 'resolved')
      .map(ticket => ({
        id: `ticket-${ticket.id}`,
        title: `Ticket: ${ticket.subject}`,
        start: new Date(`${ticket.date}T${ticket.startTime}`),
        end: new Date(`${ticket.date}T${ticket.endTime}`),
        resource: { ...ticket, type: 'ticket' },
      })),
  ];

  const eventStyleGetter = (event: any) => {
    const isTask = event.resource.type === 'task';
    const backgroundColor = isTask 
      ? event.resource.status === 'approved' ? '#10B981' : '#6366F1'
      : '#3B82F6';

    return {
      style: {
        backgroundColor,
        borderRadius: '4px',
        opacity: 0.8,
        color: 'white',
        border: 'none',
        display: 'block',
      },
    };
  };

  return (
    <div className="h-[800px] bg-white rounded-lg shadow-xl p-6">
      <h2 className="text-2xl font-bold text-black mb-6">Schedule Overview</h2>
      <BigCalendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 'calc(100% - 4rem)' }}
        eventPropGetter={eventStyleGetter}
        tooltipAccessor={(event) => `
          ${event.title}
          Status: ${event.resource.status}
          Time: ${event.resource.startTime} - ${event.resource.endTime}
        `}
      />
    </div>
  );
}
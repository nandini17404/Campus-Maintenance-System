import { Calendar as BigCalendar, dateFnsLocalizer } from 'react-big-calendar';
import format from '../../node_modules/date-fns/format';
import parse from '../../node_modules/date-fns/parse';
import startOfWeek from '../../node_modules/date-fns/startOfWeek';
import getDay from '../../node_modules/date-fns/getDay';
import enUS from 'date-fns/locale/en-US';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { useScheduleStore } from '../store/scheduleStore';
import { useWorkerRequestStore } from '../store/workerRequestStore';
import { useState } from 'react';
import { toast } from 'react-hot-toast';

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

const getStatusColor = (status: string) => {
  switch (status) {
    case 'approved':
      return '#10B981'; // green
    case 'rejected':
      return '#EF4444'; // red
    default:
      return '#6366F1'; // purple/indigo
  }
};

export default function Calendar() {
  const tasks = useScheduleStore((state) => state.tasks);
  const workerRequests = useWorkerRequestStore((state) => state.requests);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const events = [
    ...tasks.map(task => ({
      id: task.id,
      title: `${task.title} - ${task.maintenanceType}`,
      start: new Date(`${task.date}T${task.startTime}`),
      end: new Date(`${task.date}T${task.endTime}`),
      resource: { ...task, type: 'task' },
    })),
    ...workerRequests
      .filter(request => request.status === 'approved')
      .map(request => ({
        id: request.id,
        title: `${request.maintenanceType} - ${request.workerName}`,
        start: new Date(`${request.date}T${request.startTime}`),
        end: new Date(`${request.date}T${request.endTime}`),
        resource: { ...request, type: 'worker-request' },
      })),
  ];

  const handleSelectEvent = (event: any) => {
    setSelectedEvent(event.resource);
    toast((t) => (
      <div className="p-6 bg-white rounded-lg shadow-xl max-w-md">
        <h3 className="text-xl font-bold mb-3 text-purple-900 border-b pb-2">
          {event.resource.type === 'task' ? event.resource.title : event.resource.maintenanceType}
        </h3>
        <div className="space-y-2 text-gray-700">
          <p><span className="font-semibold">Status:</span> 
            <span className={`ml-2 px-2 py-0.5 rounded-full text-white text-sm ${
              event.resource.status === 'approved' ? 'bg-green-500' :
              event.resource.status === 'rejected' ? 'bg-red-500' :
              'bg-purple-500'
            }`}>
              {event.resource.status}
            </span>
          </p>
          {event.resource.type === 'task' ? (
            <>
              <p><span className="font-semibold">Created by:</span> {event.resource.createdBy}</p>
              <p><span className="font-semibold">Building:</span> {event.resource.building}</p>
              <p><span className="font-semibold">Venue:</span> {event.resource.venue}</p>
            </>
          ) : (
            <>
              <p><span className="font-semibold">Worker:</span> {event.resource.workerName}</p>
              <p><span className="font-semibold">Requested by:</span> {event.resource.userName}</p>
            </>
          )}
          <p><span className="font-semibold">Type:</span> {event.resource.maintenanceType}</p>
          <p><span className="font-semibold">Time:</span> {event.resource.startTime} - {event.resource.endTime}</p>
          <p><span className="font-semibold">Description:</span> {event.resource.message || event.resource.description}</p>
        </div>
      </div>
    ), {
      duration: 5000,
      style: {
        background: 'transparent',
        boxShadow: 'none',
      },
    });
  };

  return (
    <div className="h-[600px] bg-white rounded-lg shadow-xl p-4">
      <BigCalendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: '100%' }}
        onSelectEvent={handleSelectEvent}
        eventPropGetter={(event) => ({
          className: 'hover:cursor-pointer',
          style: {
            backgroundColor: getStatusColor(event.resource.status),
            border: 'none',
            borderRadius: '4px',
            color: 'white',
            padding: '4px 8px',
          }
        })}
        tooltipAccessor={(event) => `
          ${event.title}
          ${event.resource.type === 'task' 
            ? `${event.resource.building} - ${event.resource.venue}`
            : `Requested by: ${event.resource.userName}`
          }
          ${event.resource.startTime} - ${event.resource.endTime}
          Status: ${event.resource.status}
        `}
      />
    </div>
  );
}
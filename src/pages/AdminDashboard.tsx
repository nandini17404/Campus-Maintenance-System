import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardSidebar from '../components/DashboardSidebar';
import AdminDatabase from './AdminDatabase';
import AdminCalendar from './AdminCalendar';
import AdminWorkers from './AdminWorkers';
import BuildingTaskHistory from '../components/BuildingTaskHistory';
import { useScheduleStore } from '../store/scheduleStore';
import { useTicketStore } from '../store/ticketStore';
import { useWorkerRequestStore } from '../store/workerRequestStore';
import { useNotificationStore } from '../store/notificationStore';

export default function AdminDashboard() {
  const tasks = useScheduleStore((state) => state.tasks);
  const tickets = useTicketStore((state) => state.tickets);
  const requests = useWorkerRequestStore((state) => state.requests);
  const { addNotification } = useNotificationStore();

  const handleTaskResponse = (taskId: string, status: 'approved' | 'rejected', message: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
      useScheduleStore.getState().updateTaskStatus(taskId, status);
      
      if (status === 'approved') {
        useScheduleStore.getState().addTask({
          ...task,
          status: 'approved'
        });
      }

      addNotification({
        userId: task.createdBy,
        message: `Your task "${task.title}" has been ${status}. Message: ${message}`,
        type: status === 'approved' ? 'success' : 'warning',
        read: false
      });
    }
  };

  const handleTicketResponse = (ticketId: string, status: 'resolved' | 'pending', message: string) => {
    const ticket = tickets.find(t => t.id === ticketId);
    if (ticket) {
      useTicketStore.getState().updateTicketStatus(ticketId, status, message);
      
      if (status === 'resolved') {
        useScheduleStore.getState().addTask({
          id: `ticket-${ticket.id}`,
          title: ticket.subject,
          createdBy: ticket.createdBy,
          date: ticket.date,
          startTime: ticket.startTime,
          endTime: ticket.endTime,
          maintenanceType: 'Ticket Resolution',
          building: 'Main Building',
          venue: 'Support',
          description: ticket.message,
          status: 'approved'
        });
      }

      addNotification({
        userId: ticket.userId,
        message: `Your ticket "${ticket.subject}" has been ${status}. Response: ${message}`,
        type: status === 'resolved' ? 'success' : 'info',
        read: false
      });
    }
  };

  return (
    <div className="flex gap-6">
      <DashboardSidebar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Navigate to="database" replace />} />
          <Route 
            path="database" 
            element={
              <AdminDatabase 
                tasks={tasks}
                tickets={tickets}
                requests={requests}
                onTaskResponse={handleTaskResponse}
                onTicketResponse={handleTicketResponse}
              />
            } 
          />
          <Route path="calendar" element={<AdminCalendar tasks={tasks} tickets={tickets} />} />
          <Route path="workers" element={<AdminWorkers />} />
          <Route path="task-history" element={<BuildingTaskHistory />} />
        </Routes>
      </div>
    </div>
  );
}
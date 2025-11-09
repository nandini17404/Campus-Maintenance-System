import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardSidebar from '../components/DashboardSidebar';
import Schedule from './Schedule';
import Tickets from './Tickets';
import TicketHistory from './TicketHistory';
import ManageWorkers from './ManageWorkers';
import WorkerRequestHistory from './WorkerRequestHistory';
import UserSettings from './UserSettings';
import BuildingTaskHistory from '../components/BuildingTaskHistory';

export default function UserDashboard() {
  return (
    <div className="flex gap-6">
      <DashboardSidebar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Navigate to="schedule" replace />} />
          <Route path="schedule" element={<Schedule />} />
          <Route path="tickets" element={<Tickets />} />
          <Route path="ticket-history" element={<TicketHistory />} />
          <Route path="manage" element={<ManageWorkers />} />
          <Route path="worker-history" element={<WorkerRequestHistory />} />
          <Route path="settings" element={<UserSettings />} />
          <Route path="task-history" element={<BuildingTaskHistory />} />
    
        </Routes>
      </div>
    </div>
  );
}
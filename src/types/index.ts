export interface Task {
  id: string;
  title: string;
  createdBy: string;
  date: Date;
  startTime: string;
  endTime: string;
  maintenanceType: string;
  building: string;
  venue: string;
  description: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'customer';
}

export interface Ticket {
  id: string;
  userId: string;
  taskId: string;
  message: string;
  status: 'pending' | 'resolved';
  createdAt: Date;
}
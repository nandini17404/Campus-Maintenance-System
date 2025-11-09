import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api'
});

// Task APIs
export const createTask = async (taskData) => {
  const response = await api.post('/tasks', taskData);
  return response.data;
};

export const getTasks = async () => {
  const response = await api.get('/tasks');
  return response.data;
};

export const updateTaskStatus = async (taskId, status) => {
  const response = await api.patch(`/tasks/${taskId}/status`, { status });
  return response.data;
};

// Worker APIs
export const getWorkers = async (specialization?: string) => {
  const response = await api.get('/workers', { params: { specialization } });
  return response.data;
};

export const createWorkerRequest = async (requestData) => {
  const response = await api.post('/workers/requests', requestData);
  return response.data;
};

export const getWorkerRequests = async (workerId: string) => {
  const response = await api.get(`/workers/requests/${workerId}`);
  return response.data;
};

export const updateWorkerRequestStatus = async (requestId: string, status: string, response?: string) => {
  const res = await api.patch(`/workers/requests/${requestId}/status`, { status, response });
  return res.data;
};

// Ticket APIs
export const createTicket = async (ticketData) => {
  const response = await api.post('/tickets', ticketData);
  return response.data;
};

export const getUserTickets = async (userId: string) => {
  const response = await api.get(`/tickets/user/${userId}`);
  return response.data;
};

export const updateTicket = async (ticketId: string, status: string, response?: string) => {
  const res = await api.patch(`/tickets/${ticketId}`, { status, response });
  return res.data;
};
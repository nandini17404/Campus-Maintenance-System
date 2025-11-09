import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface WorkerRequest {
  id: string;
  workerId: string;
  workerName: string;
  userId: string;
  userName: string;
  date: string;
  startTime: string;
  endTime: string;
  message: string;
  status: 'pending' | 'approved' | 'rejected';
  maintenanceType: string;
  response?: string;
  createdAt: Date;
}

interface WorkerRequestState {
  requests: WorkerRequest[];
  addRequest: (request: Omit<WorkerRequest, 'id' | 'createdAt'>) => void;
  updateRequestStatus: (requestId: string, status: 'approved' | 'rejected', response?: string) => void;
  getWorkerRequests: (workerId: string) => WorkerRequest[];
  getUserRequests: (userId: string) => WorkerRequest[];
}

export const useWorkerRequestStore = create<WorkerRequestState>()(
  persist(
    (set, get) => ({
      requests: [],
      addRequest: (request) => set((state) => ({
        requests: [
          ...state.requests,
          {
            ...request,
            id: Date.now().toString(),
            createdAt: new Date(),
          },
        ],
      })),
      updateRequestStatus: (requestId, status, response) => set((state) => ({
        requests: state.requests.map((request) =>
          request.id === requestId
            ? { ...request, status, response }
            : request
        ),
      })),
      getWorkerRequests: (workerId) => 
        get().requests.filter(request => request.workerId === workerId),
      getUserRequests: (userId) =>
        get().requests.filter(request => request.userId === userId),
    }),
    {
      name: 'worker-request-store',
      version: 1,
    }
  )
);
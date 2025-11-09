import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WorkRequest {
  id: string;
  workerId: string;
  userId: string;
  date: Date;
  startTime: string;
  endTime: string;
  message: string;
  status: 'pending' | 'approved' | 'rejected';
  response?: string;
}

interface WorkerState {
  requests: WorkRequest[];
  addRequest: (request: WorkRequest) => void;
  updateRequestStatus: (requestId: string, status: 'approved' | 'rejected', response?: string) => void;
  getWorkerRequests: (workerId: string) => WorkRequest[];
}

export const useWorkerStore = create<WorkerState>()(
  persist(
    (set, get) => ({
      requests: [],
      addRequest: (request) => set((state) => ({
        requests: [...state.requests, request]
      })),
      updateRequestStatus: (requestId, status, response) => set((state) => ({
        requests: state.requests.map(request =>
          request.id === requestId
            ? { ...request, status, response }
            : request
        )
      })),
      getWorkerRequests: (workerId) => get().requests.filter(request => request.workerId === workerId),
    }),
    {
      name: 'worker-store',
      version: 1,
    }
  )
);
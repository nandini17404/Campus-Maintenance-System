import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Task } from '../types';

interface ScheduleState {
  tasks: Task[];
  addTask: (task: Task) => void;
  getTasks: () => Task[];
  getTasksByVenue: (building: string, venue: string) => Task[];
  updateTaskStatus: (taskId: string, status: 'pending' | 'approved' | 'rejected') => void;
  clearTasks: () => void;
}

export const useScheduleStore = create<ScheduleState>()(
  persist(
    (set, get) => ({
      tasks: [],
      addTask: (task) => set((state) => ({ 
        tasks: [...state.tasks, { ...task, id: Date.now().toString() }] 
      })),
      getTasks: () => get().tasks,
      getTasksByVenue: (building, venue) => 
        get().tasks.filter(task => 
          task.building === building && task.venue === venue
        ),
      updateTaskStatus: (taskId, status) => set((state) => ({
        tasks: state.tasks.map(task => 
          task.id === taskId ? { ...task, status } : task
        )
      })),
      clearTasks: () => set({ tasks: [] }),
    }),
    {
      name: 'schedule-store',
      version: 1,
    }
  )
);
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Notification {
  id: string;
  userId: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: Date;
}

interface NotificationState {
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => void;
  markAsRead: (notificationId: string) => void;
  clearNotifications: (userId: string) => void;
  getUnreadCount: (userId: string) => number;
}

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set, get) => ({
      notifications: [],
      addNotification: (notification) => set((state) => ({
        notifications: [
          {
            ...notification,
            id: Date.now().toString(),
            createdAt: new Date(),
          },
          ...state.notifications,
        ],
      })),
      markAsRead: (notificationId) => set((state) => ({
        notifications: state.notifications.map((n) =>
          n.id === notificationId ? { ...n, read: true } : n
        ),
      })),
      clearNotifications: (userId) => set((state) => ({
        notifications: state.notifications.filter((n) => n.userId !== userId),
      })),
      getUnreadCount: (userId) => 
        get().notifications.filter((n) => n.userId === userId && !n.read).length,
    }),
    {
      name: 'notification-store',
      version: 1,
    }
  )
);
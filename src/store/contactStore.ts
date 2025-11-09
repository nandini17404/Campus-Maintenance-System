import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: 'pending' | 'resolved';
  createdAt: Date;
  userId: string;
  response?: string;
}

interface ContactState {
  messages: ContactMessage[];
  addContact: (message: ContactMessage) => void;
  updateStatus: (id: string, status: 'pending' | 'resolved', response?: string) => void;
  getMessages: () => ContactMessage[];
}

export const useContactStore = create<ContactState>()(
  persist(
    (set, get) => ({
      messages: [],
      addContact: (message) => set((state) => ({
        messages: [...state.messages, message],
      })),
      updateStatus: (id, status, response) => set((state) => ({
        messages: state.messages.map((msg) =>
          msg.id === id ? { ...msg, status, response } : msg
        ),
      })),
      getMessages: () => get().messages,
    }),
    {
      name: 'contact-store',
      version: 1,
    }
  )
);
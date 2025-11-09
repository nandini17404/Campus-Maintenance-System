import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Ticket {
  id: string;
  userId: string;
  subject: string;
  message: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'resolved';
  createdAt: Date;
  date: string;
  startTime: string;
  endTime: string;
  createdBy: string;
  response?: string;
}

interface TicketState {
  tickets: Ticket[];
  addTicket: (ticket: Ticket) => void;
  updateTicketStatus: (ticketId: string, status: 'pending' | 'resolved', response?: string) => void;
  getTickets: () => Ticket[];
}

export const useTicketStore = create<TicketState>()(
  persist(
    (set, get) => ({
      tickets: [],
      addTicket: (ticket) => set((state) => ({
        tickets: [...state.tickets, ticket],
      })),
      updateTicketStatus: (ticketId, status, response) => set((state) => ({
        tickets: state.tickets.map((ticket) =>
          ticket.id === ticketId
            ? { ...ticket, status, response: response || ticket.response }
            : ticket
        ),
      })),
      getTickets: () => get().tickets,
    }),
    {
      name: 'ticket-store',
      version: 1,
    }
  )
);
import React from 'react';
import { format } from 'date-fns';
import { useTicketStore } from '../store/ticketStore';
import { useAuthStore } from '../store/authStore';

export default function TicketHistory() {
  const { user } = useAuthStore();
  const tickets = useTicketStore((state) => state.tickets);
  const userTickets = tickets.filter(ticket => ticket.userId === user?.id);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-black mb-6">Ticket History</h2>

      <div className="space-y-4">
        {userTickets.map(ticket => (
          <div
            key={ticket.id}
            className="border border-purple-100 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-semibold text-lg text-black">{ticket.subject}</h3>
                <p className="text-sm text-gray-600">
                  Created on {format(new Date(ticket.createdAt), 'MMM dd, yyyy')}
                </p>
                <p className="text-sm text-gray-600">
                  Time: {ticket.startTime} - {ticket.endTime}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  ticket.priority === 'high' 
                    ? 'bg-red-100 text-red-800'
                    : ticket.priority === 'medium'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-green-100 text-green-800'
                }`}>
                  {ticket.priority}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  ticket.status === 'resolved'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-purple-100 text-purple-800'
                }`}>
                  {ticket.status}
                </span>
              </div>
            </div>

            <p className="text-black mb-3">{ticket.message}</p>

            {ticket.response && (
              <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-black">
                  <span className="font-medium">Admin Response:</span> {ticket.response}
                </p>
              </div>
            )}
          </div>
        ))}
        {userTickets.length === 0 && (
          <p className="text-center py-8 text-gray-500">No tickets found</p>
        )}
      </div>
    </div>
  );
}
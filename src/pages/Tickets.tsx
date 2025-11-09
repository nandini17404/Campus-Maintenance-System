import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useAuthStore } from '../store/authStore';
import { useTicketStore } from '../store/ticketStore';
import { useNavigate } from 'react-router-dom';


const buildings = [
  'IT Building',
  'MANET',
  'ISBJ',
  'Bioengineering',
  'Sports Complex',
];

const venues = {
  'IT Building': ['Auditorium', 'Conference Room', 'Lobby', 'Cafeteria','North Block','South Block','Library'],
  'MANET': ['Lab 1', 'Lab 2', 'Lab 3', 'Lecture Hall'],
  'ISBJ': ['SHD', 'SICS', 'Study Area', 'Archives'],
  'Bioengineering': ['Room 1', 'Activity Room', 'Meeting Room','Chemistry Lab','Physics Lab'],
  'Sports Complex': ['Gymnasium', 'Swimming Pool', 'Courts','NCC'],
};
export default function Tickets() {
  const { user } = useAuthStore();
  const { addTicket } = useTicketStore();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    subject: '',
    message: '',
    priority: 'medium',
    date: '',
    startTime: '',
    endTime: '',
    building: '',
    venue: '',
    createdBy: user?.name || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to submit a ticket');
      return;
    }

    const newTicket = {
      id: Date.now().toString(),
      userId: user.id,
      subject: formData.subject,
      message: formData.message,
      priority: formData.priority,
      date: formData.date,
      startTime: formData.startTime,
      endTime: formData.endTime,
      building: formData.building,
      venue: formData.venue,
      createdBy: formData.createdBy,
      status: 'pending',
      createdAt: new Date(),
    };

    addTicket(newTicket);
    toast.success('Ticket submitted successfully!');
    navigate('/dashboard/ticket-history');
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-lg">
      <div className="text-center mb-8">
        <MessageSquare className="h-12 w-12 mx-auto mb-4 text-purple-600" />
        <h2 className="text-3xl font-bold text-black">Submit a Ticket</h2>
        <p className="text-gray-600">Need help? Submit a ticket and we'll get back to you</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block mb-2 text-black">Created By</label>
          <input
            type="text"
            value={formData.createdBy}
            disabled
            className="w-full p-2 rounded bg-gray-50 border border-gray-300"
          />
        </div>

        <div>
          <label className="block mb-2 text-black">Subject</label>
          <input
            type="text"
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            className="w-full p-2 rounded bg-white border border-gray-300 focus:border-purple-500 text-black"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-2 text-black">Building</label>
            <select
              value={formData.building}
              onChange={(e) => setFormData({ ...formData, building: e.target.value, venue: '' })}
              className="w-full p-2 rounded bg-white border border-gray-300 focus:border-purple-500 text-black"
              required
            >
              <option value="">Select building</option>
              {buildings.map((building) => (
                <option key={building} value={building}>{building}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-2 text-black">Venue</label>
            <select
              value={formData.venue}
              onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
              className="w-full p-2 rounded bg-white border border-gray-300 focus:border-purple-500 text-black"
              required
              disabled={!formData.building}
            >
              <option value="">Select venue</option>
              {formData.building && venues[formData.building as keyof typeof venues].map((venue) => (
                <option key={venue} value={venue}>{venue}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block mb-2 text-black">Date</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full p-2 rounded bg-white border border-gray-300 focus:border-purple-500 text-black"
              required
            />
          </div>
          <div>
            <label className="block mb-2 text-black">Start Time</label>
            <input
              type="time"
              value={formData.startTime}
              onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
              className="w-full p-2 rounded bg-white border border-gray-300 focus:border-purple-500 text-black"
              required
            />
          </div>
          <div>
            <label className="block mb-2 text-black">End Time</label>
            <input
              type="time"
              value={formData.endTime}
              onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
              className="w-full p-2 rounded bg-white border border-gray-300 focus:border-purple-500 text-black"
              required
            />
          </div>
        </div>

        <div>
          <label className="block mb-2 text-black">Priority</label>
          <select
            value={formData.priority}
            onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
            className="w-full p-2 rounded bg-white border border-gray-300 focus:border-purple-500 text-black"
            required
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div>
          <label className="block mb-2 text-black">Message</label>
          <textarea
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full p-2 rounded bg-white border border-gray-300 focus:border-purple-500 text-black"
            rows={6}
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded transition-colors"
        >
          Submit Ticket
        </button>
      </form>
    </div>
  );
}
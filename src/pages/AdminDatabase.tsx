import React, { useState } from 'react';
import { format } from 'date-fns';
import { Database, Users, Calendar, Ticket, Wrench, MessageSquare } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useContactStore } from '../store/contactStore';
import { useAuthStore } from '../store/authStore';
import { useScheduleStore } from '../store/scheduleStore';
import { useTicketStore } from '../store/ticketStore';
import { useWorkerRequestStore } from '../store/workerRequestStore';

interface AdminDatabaseProps {
  tasks: any[];
  tickets: any[];
  requests: any[];
  onTaskResponse: (taskId: string, status: 'approved' | 'rejected', message: string) => void;
  onTicketResponse: (ticketId: string, status: 'resolved' | 'pending', message: string) => void;
}

export default function AdminDatabase({ 
  tasks, 
  tickets, 
  requests,
  onTaskResponse,
  onTicketResponse
}: AdminDatabaseProps) {
  const [activeTab, setActiveTab] = useState('stats');
  const [responseMessage, setResponseMessage] = useState('');
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const { messages: contactMessages, updateStatus } = useContactStore();
  const { users } = useAuthStore();
  const allTasks = useScheduleStore((state) => state.tasks);
  const allTickets = useTicketStore((state) => state.tickets);
  const allRequests = useWorkerRequestStore((state) => state.requests);

  const stats = {
    users: Object.keys(users || {}).length,
    tasks: allTasks.length,
    tickets: allTickets.length,
    requests: allRequests.length,
    contacts: contactMessages.length
  };

  const handleResponse = (type: 'task' | 'ticket' | 'contact', id: string, status: string) => {
    if (!responseMessage) {
      toast.error('Please enter a response message');
      return;
    }

    if (type === 'task') {
      onTaskResponse(id, status as 'approved' | 'rejected', responseMessage);
    } else if (type === 'ticket') {
      onTicketResponse(id, status as 'resolved' | 'pending', responseMessage);
    } else if (type === 'contact') {
      updateStatus(id, status as 'resolved', responseMessage);
    }

    setResponseMessage('');
    setSelectedItem(null);
    toast.success(`${type} ${status} successfully`);
  };

  const tabs = [
    { id: 'stats', label: 'Statistics', icon: Database },
    { id: 'tasks', label: 'Tasks', icon: Calendar },
    { id: 'tickets', label: 'Tickets', icon: Ticket },
    { id: 'contacts', label: 'Contact Messages', icon: MessageSquare },
  ];

  const renderStats = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {Object.entries(stats).map(([key, value]) => (
        <div key={key} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800 capitalize">{key}</h3>
            {key === 'users' && <Users className="h-6 w-6 text-purple-600" />}
            {key === 'tasks' && <Calendar className="h-6 w-6 text-purple-600" />}
            {key === 'tickets' && <Ticket className="h-6 w-6 text-purple-600" />}
            {key === 'requests' && <Wrench className="h-6 w-6 text-purple-600" />}
            {key === 'contacts' && <MessageSquare className="h-6 w-6 text-purple-600" />}
          </div>
          <p className="text-3xl font-bold text-purple-600">{value}</p>
        </div>
      ))}
    </div>
  );

  const renderTasks = () => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <table className="min-w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Created By</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {allTasks.map((task) => (
            <tr key={task.id}>
              <td className="px-6 py-4 text-sm text-gray-900">{task.title}</td>
              <td className="px-6 py-4 text-sm text-gray-900">{task.createdBy}</td>
              <td className="px-6 py-4 text-sm text-gray-900">
                {format(new Date(task.date), 'MMM dd, yyyy')}
              </td>
              <td className="px-6 py-4 text-sm text-gray-900">
                {task.startTime} - {task.endTime}
              </td>
              <td className="px-6 py-4 text-sm text-gray-900">{task.maintenanceType}</td>
              <td className="px-6 py-4 text-sm">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  task.status === 'approved' ? 'bg-green-100 text-green-800' :
                  task.status === 'rejected' ? 'bg-red-100 text-red-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {task.status}
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-gray-900">
                {task.status === 'pending' && (
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setSelectedItem({ type: 'task', data: task })}
                      className="text-purple-600 hover:text-purple-900"
                    >
                      Respond
                    </button>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderTickets = () => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <table className="min-w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Created By</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Building</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Venue</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Priority</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {allTickets.map((ticket) => (
            <tr key={ticket.id}>
              <td className="px-6 py-4 text-sm text-gray-900">{ticket.subject}</td>
              <td className="px-6 py-4 text-sm text-gray-900">{ticket.createdBy}</td>
              <td className="px-6 py-4 text-sm text-gray-900">{ticket.building}</td>
              <td className="px-6 py-4 text-sm text-gray-900">{ticket.venue}</td>
              <td className="px-6 py-4 text-sm">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  ticket.priority === 'high' ? 'bg-red-100 text-red-800' :
                  ticket.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {ticket.priority}
                </span>
              </td>
              <td className="px-6 py-4 text-sm">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  ticket.status === 'resolved' ? 'bg-green-100 text-green-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {ticket.status}
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-gray-900">
                {ticket.status === 'pending' && (
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setSelectedItem({ type: 'ticket', data: ticket })}
                      className="text-purple-600 hover:text-purple-900"
                    >
                      Respond
                    </button>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderContacts = () => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <table className="min-w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Message</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {contactMessages.map((message) => (
            <tr key={message.id}>
              <td className="px-6 py-4 text-sm text-gray-900">{message.name}</td>
              <td className="px-6 py-4 text-sm text-gray-900">{message.email}</td>
              <td className="px-6 py-4 text-sm text-gray-900">{message.phone}</td>
              <td className="px-6 py-4 text-sm text-gray-900">{message.message}</td>
              <td className="px-6 py-4 text-sm">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  message.status === 'resolved' ? 'bg-green-100 text-green-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {message.status}
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-gray-900">
                {message.status === 'pending' && (
                  <button
                    onClick={() => setSelectedItem({ type: 'contact', data: message })}
                    className="text-purple-600 hover:text-purple-900"
                  >
                    Respond
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-black">Database Management</h2>

      <div className="flex space-x-4 overflow-x-auto pb-2">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              activeTab === id
                ? 'bg-purple-600 text-white'
                : 'bg-white text-gray-600 hover:bg-purple-50'
            }`}
          >
            <Icon className="h-5 w-5" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {activeTab === 'stats' && renderStats()}
        {activeTab === 'tasks' && renderTasks()}
        {activeTab === 'tickets' && renderTickets()}
        {activeTab === 'contacts' && renderContacts()}
      </div>

      {/* Response Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-black mb-4">
              Respond to {selectedItem.type.charAt(0).toUpperCase() + selectedItem.type.slice(1)}
            </h3>
            <div className="space-y-4">
              <textarea
                value={responseMessage}
                onChange={(e) => setResponseMessage(e.target.value)}
                placeholder="Enter your response..."
                className="w-full p-2 border border-gray-300 rounded-md text-black"
                rows={4}
              />
              <div className="flex space-x-4">
                {selectedItem.type === 'ticket' ? (
                  <>
                    <button
                      onClick={() => handleResponse('ticket', selectedItem.data.id, 'resolved')}
                      className="flex-1 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600"
                    >
                      Resolve
                    </button>
                    <button
                      onClick={() => handleResponse('ticket', selectedItem.data.id, 'rejected')}
                      className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
                    >
                      Reject
                    </button>
                  </>
                ) : selectedItem.type === 'contact' ? (
                  <button
                    onClick={() => handleResponse('contact', selectedItem.data.id, 'resolved')}
                    className="flex-1 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600"
                  >
                    Mark as Resolved
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => handleResponse('task', selectedItem.data.id, 'approved')}
                      className="flex-1 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleResponse('task', selectedItem.data.id, 'rejected')}
                      className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
                    >
                      Reject
                    </button>
                  </>
                )}
                <button
                  onClick={() => {
                    setSelectedItem(null);
                    setResponseMessage('');
                  }}
                  className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
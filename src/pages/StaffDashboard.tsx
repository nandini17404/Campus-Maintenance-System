import React, { useState } from 'react';
import { format } from 'date-fns';
import { useWorkerRequestStore } from '../store/workerRequestStore';
import { useAuthStore } from '../store/authStore';
import { useNotificationStore } from '../store/notificationStore';
import { useScheduleStore } from '../store/scheduleStore';
import { toast } from 'react-hot-toast';
import Calendar from '../components/Calendar';

export default function StaffDashboard() {
  const { user } = useAuthStore();
  const { requests, updateRequestStatus } = useWorkerRequestStore();
  const { addNotification } = useNotificationStore();
  const { addTask } = useScheduleStore();
  const [responseText, setResponseText] = useState('');
  const [selectedRequest, setSelectedRequest] = useState(null);

  // Filter requests for the current staff member
  const workerRequests = requests.filter(request => 
    request.workerId === user?.id || 
    request.maintenanceType === user?.specialization
  );

  const handleResponse = (requestId: string, status: 'approved' | 'rejected') => {
    if (!responseText.trim()) {
      toast.error('Please enter a response');
      return;
    }

    const request = requests.find(r => r.id === requestId);
    if (!request) return;

    updateRequestStatus(requestId, status, responseText);

    // If approved, add to schedule
    if (status === 'approved') {
      addTask({
        id: `worker-request-${requestId}`,
        title: `Worker Request: ${request.maintenanceType}`,
        createdBy: request.userName,
        date: request.date,
        startTime: request.startTime,
        endTime: request.endTime,
        maintenanceType: request.maintenanceType,
        building: 'Assigned Location',
        venue: 'Maintenance Area',
        description: request.message,
        status: 'approved'
      });
    }

    // Notify the user
    addNotification({
      userId: request.userId,
      message: `Your maintenance request for ${request.maintenanceType} has been ${status}. Response: ${responseText}`,
      type: status === 'approved' ? 'success' : 'warning',
      read: false,
    });

    toast.success(`Request ${status} successfully`);
    setSelectedRequest(null);
    setResponseText('');
  };

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-black mb-6">Staff Dashboard</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4 text-black">Maintenance Requests</h3>
          <div className="space-y-4">
            {workerRequests.map(request => (
              <div
                key={request.id}
                className="border border-purple-100 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-semibold text-lg text-black">{request.maintenanceType}</h4>
                    <p className="text-sm text-gray-600">From: {request.userName}</p>
                    <p className="text-sm text-gray-600">
                      Date: {format(new Date(request.date), 'MMM dd, yyyy')}
                    </p>
                    <p className="text-sm text-gray-600">
                      Time: {request.startTime} - {request.endTime}
                    </p>
                    <p className="text-sm text-gray-600">Message: {request.message}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    request.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-800'
                      : request.status === 'approved'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                  </span>
                </div>

                {request.status === 'pending' && (
                  <div className="space-y-4">
                    <textarea
                      value={responseText}
                      onChange={(e) => setResponseText(e.target.value)}
                      placeholder="Enter your response..."
                      className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 text-black"
                      rows={3}
                    />
                    <div className="flex gap-4">
                      <button
                        onClick={() => handleResponse(request.id, 'approved')}
                        className="flex-1 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleResponse(request.id, 'rejected')}
                        className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                )}

                {request.response && (
                  <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-black">
                      <span className="font-medium">Your Response:</span> {request.response}
                    </p>
                  </div>
                )}
              </div>
            ))}
            {workerRequests.length === 0 && (
              <p className="text-center py-8 text-gray-500">No requests found</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4 text-black">Schedule</h3>
          <Calendar />
        </div>
      </div>
    </div>
  );
}
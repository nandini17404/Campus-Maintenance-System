import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import { useWorkerRequestStore } from '../store/workerRequestStore';
import { useNotificationStore } from '../store/notificationStore';
import { format } from 'date-fns';

export default function AdminWorkers() {
  const { requests, updateRequestStatus } = useWorkerRequestStore();
  const { addNotification } = useNotificationStore();
  const [responseMessage, setResponseMessage] = useState('');
  const [selectedRequest, setSelectedRequest] = useState(null);

  const handleResponse = (requestId: string, status: 'approved' | 'rejected') => {
    if (!responseMessage.trim()) {
      toast.error('Please enter a response message');
      return;
    }

    const request = requests.find(r => r.id === requestId);
    if (!request) return;

    updateRequestStatus(requestId, status, responseMessage);
    
    addNotification({
      userId: request.userId,
      message: `Your worker request for ${request.maintenanceType} has been ${status}. Message: ${responseMessage}`,
      type: status === 'approved' ? 'success' : 'warning',
      read: false
    });

    setResponseMessage('');
    setSelectedRequest(null);
    toast.success(`Request ${status} successfully`);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-black mb-6">Worker Requests</h2>
      
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="space-y-4">
          {requests.map(request => (
            <div key={request.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-lg text-black">{request.maintenanceType}</h3>
                  <p className="text-sm text-gray-600">Worker: {request.workerName}</p>
                  <p className="text-sm text-gray-600">Requested by: {request.userName}</p>
                  <p className="text-sm text-gray-600">
                    Date: {format(new Date(request.date), 'MMM dd, yyyy')}
                  </p>
                  <p className="text-sm text-gray-600">
                    Time: {request.startTime} - {request.endTime}
                  </p>
                  <p className="text-sm text-gray-600">Message: {request.message}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  request.status === 'approved' ? 'bg-green-100 text-green-800' :
                  request.status === 'rejected' ? 'bg-red-100 text-red-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                </span>
              </div>

              {request.status === 'pending' && (
                <div className="mt-4 space-y-4">
                  <textarea
                    value={responseMessage}
                    onChange={(e) => setResponseMessage(e.target.value)}
                    placeholder="Enter response message..."
                    className="w-full p-2 border border-gray-300 rounded-lg text-black"
                    rows={3}
                  />
                  <div className="flex space-x-4">
                    <button
                      onClick={() => handleResponse(request.id, 'approved')}
                      className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleResponse(request.id, 'rejected')}
                      className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              )}

              {request.response && (
                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-black">
                    <span className="font-medium">Response:</span> {request.response}
                  </p>
                </div>
              )}
            </div>
          ))}
          {requests.length === 0 && (
            <p className="text-center text-gray-500">No worker requests found</p>
          )}
        </div>
      </div>
    </div>
  );
}
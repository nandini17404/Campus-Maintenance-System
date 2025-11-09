import React from 'react';
import { format } from 'date-fns';
import { useWorkerRequestStore } from '../store/workerRequestStore';
import { useAuthStore } from '../store/authStore';

export default function WorkerRequestHistory() {
  const { user } = useAuthStore();
  const { requests } = useWorkerRequestStore();
  const userRequests = requests.filter(request => request.userId === user?.id);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-black mb-6">Worker Request History</h2>

      <div className="space-y-4">
        {userRequests.map(request => (
          <div
            key={request.id}
            className="border border-purple-100 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-semibold text-lg text-black">{request.maintenanceType}</h3>
                <p className="text-sm text-gray-600">Worker: {request.workerName}</p>
                <p className="text-sm text-gray-600">
                  Requested on: {format(new Date(request.date), 'MMM dd, yyyy')}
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

            {request.response && (
              <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-black">
                  <span className="font-medium">Response:</span> {request.response}
                </p>
              </div>
            )}
          </div>
        ))}
        {userRequests.length === 0 && (
          <p className="text-center text-gray-500">No worker requests found</p>
        )}
      </div>
    </div>
  );
}
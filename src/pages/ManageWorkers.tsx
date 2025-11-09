import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import { workers } from '../data/workers';
import DatePicker from 'react-datepicker';
import { useWorkerRequestStore } from '../store/workerRequestStore';
import { useAuthStore } from '../store/authStore';
import { useNotificationStore } from '../store/notificationStore';
import "react-datepicker/dist/react-datepicker.css";

const maintenanceTypes = ['All', 'Plumbing', 'Electrical', 'HVAC', 'Cleaning', 'Furniture Repair'];

export default function ManageWorkers() {
  const { user } = useAuthStore();
  const { addRequest, requests } = useWorkerRequestStore();
  const { addNotification } = useNotificationStore();
  const [selectedType, setSelectedType] = useState('All');
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [requestForm, setRequestForm] = useState({
    date: new Date(),
    startTime: '',
    endTime: '',
    message: '',
  });
  
  const filteredWorkers = selectedType === 'All' 
    ? Object.values(workers).flat()
    : workers[selectedType] || [];

  // Check if worker is available at the requested time
  const checkWorkerAvailability = (workerId: string, date: Date, startTime: string, endTime: string) => {
    const requestStart = new Date(`${date.toISOString().split('T')[0]}T${startTime}`);
    const requestEnd = new Date(`${date.toISOString().split('T')[0]}T${endTime}`);

    return !requests.some(request => {
      if (request.workerId === workerId && request.status === 'approved') {
        const existingStart = new Date(`${request.date}T${request.startTime}`);
        const existingEnd = new Date(`${request.date}T${request.endTime}`);
        return (requestStart < existingEnd && requestEnd > existingStart);
      }
      return false;
    });
  };

  const handleHireRequest = (worker) => {
    if (!worker.available) {
      toast.error('Worker is currently unavailable');
      return;
    }
    setSelectedWorker(worker);
  };

  const handleSubmitRequest = (e) => {
    e.preventDefault();

    if (!checkWorkerAvailability(selectedWorker.id, requestForm.date, requestForm.startTime, requestForm.endTime)) {
      toast.error('Worker is already booked for this time slot');
      return;
    }

    const newRequest = {
      workerId: selectedWorker.id,
      workerName: selectedWorker.name,
      userId: user.id,
      userName: user.name,
      date: requestForm.date.toISOString().split('T')[0],
      startTime: requestForm.startTime,
      endTime: requestForm.endTime,
      message: requestForm.message,
      status: 'pending',
      maintenanceType: selectedType === 'All' ? selectedWorker.id.charAt(0) === 'P' ? 'Plumbing' : 
                                               selectedWorker.id.charAt(0) === 'E' ? 'Electrical' :
                                               selectedWorker.id.charAt(0) === 'H' ? 'HVAC' :
                                               selectedWorker.id.charAt(0) === 'C' ? 'Cleaning' :
                                               'Furniture Repair' : selectedType,
    };

    addRequest(newRequest);

    // Notify staff
    addNotification({
      userId: 'staff',
      message: `New work request from ${user.name} for ${newRequest.maintenanceType}`,
      type: 'info',
      read: false,
    });

    toast.success('Request sent successfully');
    setSelectedWorker(null);
    setRequestForm({
      date: new Date(),
      startTime: '',
      endTime: '',
      message: '',
    });
  };

  // Update worker availability based on approved requests
  const getWorkerAvailability = (workerId: string) => {
    return !requests.some(request => 
      request.workerId === workerId && 
      request.status === 'approved' &&
      new Date(request.date).toDateString() === new Date().toDateString()
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-black mb-6">Manage Workers</h2>
      
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {maintenanceTypes.map(type => (
          <button
            key={type}
            onClick={() => setSelectedType(type)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedType === type
                ? 'bg-purple-600 text-white'
                : 'bg-purple-100 text-purple-600 hover:bg-purple-200'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredWorkers.map(worker => {
          const isAvailable = getWorkerAvailability(worker.id);
          return (
            <div key={worker.id} className="border border-purple-100 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-lg text-black">{worker.name}</h3>
                  <p className="text-sm text-gray-600">ID: {worker.id}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  isAvailable 
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {isAvailable ? 'Available' : 'Busy'}
                </span>
              </div>
              
              <div className="space-y-2 mb-4">
                <p className="text-sm text-black">
                  <span className="font-medium">Experience:</span> {worker.experience}
                </p>
                <p className="text-sm text-black">
                  <span className="font-medium">Rating:</span> {worker.rating}/5.0
                </p>
              </div>

              <button
                onClick={() => handleHireRequest(worker)}
                className={`w-full py-2 rounded-lg text-sm font-medium transition-colors ${
                  isAvailable
                    ? 'bg-purple-600 hover:bg-purple-700 text-white'
                    : 'bg-gray-300 text-gray-600 cursor-not-allowed'
                }`}
                disabled={!isAvailable}
              >
                {isAvailable ? 'Send Request' : 'Currently Unavailable'}
              </button>
            </div>
          );
        })}
      </div>

      {selectedWorker && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-black mb-4">Send Request to {selectedWorker.name}</h3>
            <form onSubmit={handleSubmitRequest} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <DatePicker
                  selected={requestForm.date}
                  onChange={(date) => setRequestForm({ ...requestForm, date })}
                  className="w-full p-2 border border-gray-300 rounded-md text-black"
                  minDate={new Date()}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
                  <input
                    type="time"
                    value={requestForm.startTime}
                    onChange={(e) => setRequestForm({ ...requestForm, startTime: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-md text-black"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                  <input
                    type="time"
                    value={requestForm.endTime}
                    onChange={(e) => setRequestForm({ ...requestForm, endTime: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-md text-black"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  value={requestForm.message}
                  onChange={(e) => setRequestForm({ ...requestForm, message: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md text-black"
                  rows={4}
                  required
                  placeholder="Describe your maintenance needs..."
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex-1 bg-purple-600 text-white py-2 rounded-md hover:bg-purple-700"
                >
                  Send Request
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedWorker(null)}
                  className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-md hover:bg-gray-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
import React, { useState, useEffect } from 'react';
import DatePicker from 'react-datepicker';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { useAuthStore } from '../store/authStore';
import { useScheduleStore } from '../store/scheduleStore';
import Calendar from '../components/Calendar';
import TaskDetails from '../components/TaskDetails';
import "react-datepicker/dist/react-datepicker.css";

const maintenanceTasks = [
  'Electrical Maintenance',
  'Plumbing',
  'HVAC',
  'Cleaning',
  'Furniture Repair',
  'IT Infrastructure',
];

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

export default function Schedule() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuthStore();
  const { tasks, addTask } = useScheduleStore();
  const [showDetails, setShowDetails] = useState(false);
  const [currentTask, setCurrentTask] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Please login to schedule tasks');
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const [formData, setFormData] = useState({
    title: '',
    createdBy: user?.name || '',
    date: new Date(),
    startTime: '',
    endTime: '',
    maintenanceType: '',
    building: '',
    venue: '',
    description: '',
    status: 'pending'
  });

  const checkOverlap = (newStart: Date, newEnd: Date, building: string, venue: string) => {
    return tasks.some(task => {
      if (task.building !== building || task.venue !== venue) return false;
      
      const existingStart = new Date(`${task.date}T${task.startTime}`);
      const existingEnd = new Date(`${task.date}T${task.endTime}`);
      
      return (newStart < existingEnd && newEnd > existingStart);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newStart = new Date(`${formData.date.toISOString().split('T')[0]}T${formData.startTime}`);
    const newEnd = new Date(`${formData.date.toISOString().split('T')[0]}T${formData.endTime}`);

    if (checkOverlap(newStart, newEnd, formData.building, formData.venue)) {
      toast.error('This slot is already booked. Please check the calendar for available slots.');
      return;
    }

    const newTask = {
      id: Date.now().toString(),
      ...formData,
      date: formData.date.toISOString().split('T')[0],
    };

    addTask(newTask);
    setCurrentTask(newTask);
    setShowDetails(true);
    toast.success('Task scheduled successfully!');
    
    // Reset form
    setFormData({
      title: '',
      createdBy: user?.name || '',
      date: new Date(),
      startTime: '',
      endTime: '',
      maintenanceType: '',
      building: '',
      venue: '',
      description: '',
      status: 'pending'
    });
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card">
          <h2 className="text-2xl font-bold text-purple-900 mb-6">Schedule Maintenance Task</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">Task Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="form-input"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Created By</label>
                <input
                  type="text"
                  value={formData.createdBy}
                  className="form-input"
                  disabled
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">Date</label>
                <DatePicker
                  selected={formData.date}
                  onChange={(date) => setFormData({ ...formData, date: date || new Date() })}
                  className="form-input"
                  minDate={new Date()}
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Start Time</label>
                <input
                  type="time"
                  value={formData.startTime}
                  onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                  className="form-input"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">End Time</label>
                <input
                  type="time"
                  value={formData.endTime}
                  onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                  className="form-input"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Maintenance Type</label>
              <select
                value={formData.maintenanceType}
                onChange={(e) => setFormData({ ...formData, maintenanceType: e.target.value })}
                className="form-input"
                required
              >
                <option value="">Select type</option>
                {maintenanceTasks.map((task) => (
                  <option key={task} value={task}>{task}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">Building</label>
                <select
                  value={formData.building}
                  onChange={(e) => setFormData({ ...formData, building: e.target.value, venue: '' })}
                  className="form-input"
                  required
                >
                  <option value="">Select building</option>
                  {buildings.map((building) => (
                    <option key={building} value={building}>{building}</option>
                  ))}
                </select>
              </div>

              {formData.building && (
                <div>
                  <label className="block text-gray-700 mb-2">Venue</label>
                  <select
                    value={formData.venue}
                    onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                    className="form-input"
                    required
                  >
                    <option value="">Select venue</option>
                    {venues[formData.building as keyof typeof venues].map((venue) => (
                      <option key={venue} value={venue}>{venue}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="form-input"
                rows={4}
                required
              />
            </div>

            <button type="submit" className="btn-primary w-full">
              Schedule Task
            </button>
          </form>
        </div>

        <div className="card">
          <h3 className="text-xl font-bold text-purple-900 mb-4">Available Slots</h3>
          <Calendar />
        </div>
      </div>

      {showDetails && currentTask && (
        <TaskDetails task={currentTask} />
      )}
    </div>
  );
}
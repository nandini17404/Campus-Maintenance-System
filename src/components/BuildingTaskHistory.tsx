import React, { useState } from 'react';
import { format } from 'date-fns';
import { Building } from 'lucide-react';
import { useScheduleStore } from '../store/scheduleStore';

const buildings = [
  'IT Building',
  'MANET',
  'ISBJ',
  'Bioengineering',
  'Sports Complex',
];

export default function BuildingTaskHistory() {
  const [selectedBuilding, setSelectedBuilding] = useState(buildings[0]);
  const tasks = useScheduleStore((state) => state.tasks);

  const buildingTasks = tasks.filter(task => task.building === selectedBuilding);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-black mb-6">Building Task History</h2>
      
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {buildings.map(building => (
          <button
            key={building}
            onClick={() => setSelectedBuilding(building)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              selectedBuilding === building
                ? 'bg-purple-600 text-white'
                : 'bg-purple-50 text-purple-600 hover:bg-purple-100'
            }`}
          >
            <Building className="h-4 w-4" />
            <span>{building}</span>
          </button>
        ))}
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Task</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Venue</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {buildingTasks.map((task) => (
              <tr key={task.id}>
                <td className="px-6 py-4 text-sm text-gray-900">{task.title}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{task.venue}</td>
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
              </tr>
            ))}
            {buildingTasks.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-4 text-sm text-gray-500 text-center">
                  No tasks found for this building
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
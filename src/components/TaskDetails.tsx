import { jsPDF } from 'jspdf';
import { Task } from '../types';

interface Props {
  task: Task;
}

export default function TaskDetails({ task }: Props) {
  const printTask = () => {
    const doc = new jsPDF();
    
    doc.setFontSize(16);
    doc.text('Maintenance Task Details', 20, 20);
    
    doc.setFontSize(12);
    doc.text(`Title: ${task.title}`, 20, 40);
    doc.text(`Date: ${new Date(task.date).toLocaleDateString()}`, 20, 50);
    doc.text(`Time: ${task.startTime} - ${task.endTime}`, 20, 60);
    doc.text(`Building: ${task.building}`, 20, 70);
    doc.text(`Venue: ${task.venue}`, 20, 80);
    doc.text(`Type: ${task.maintenanceType}`, 20, 90);
    doc.text(`Description: ${task.description}`, 20, 100);
    
    doc.save(`maintenance-task-${task.id}.pdf`);
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg p-6 rounded-lg text-black">
      <h3 className="text-xl font-semibold mb-4">Task Details</h3>
      <div className="space-y-2">
        <p><strong>Title:</strong> {task.title}</p>
        <p><strong>Date:</strong> {new Date(task.date).toLocaleDateString()}</p>
        <p><strong>Time:</strong> {task.startTime} - {task.endTime}</p>
        <p><strong>Building:</strong> {task.building}</p>
        <p><strong>Venue:</strong> {task.venue}</p>
        <p><strong>Type:</strong> {task.maintenanceType}</p>
        <p><strong>Description:</strong> {task.description}</p>
      </div>
      <button
        onClick={printTask}
        className="mt-4 bg-purple-600 hover:bg-purple-700 text-black px-4 py-2 rounded"
      >
        Print Details
      </button>
    </div>
  );
}
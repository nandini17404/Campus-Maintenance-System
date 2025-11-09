import { PriorityQueue } from './PriorityQueue.js';

export class TaskScheduler {
  constructor() {
    this.taskQueue = new PriorityQueue();
    this.scheduledTasks = new Map(); // Using Map for O(1) lookup
  }

  
  addTask(task) {
    const priority = this._calculatePriority(task);
    this.taskQueue.enqueue(task, priority);
  }

  
  getNextTask() {
    return this.taskQueue.dequeue()?.task;
  }

  // Check for scheduling conflicts - O(1)
  hasConflict(newTask) {
    const taskKey = `${newTask.date}_${newTask.building}_${newTask.venue}`;
    const existingTask = this.scheduledTasks.get(taskKey);
    
    if (!existingTask) return false;

    const newStart = this._timeToMinutes(newTask.startTime);
    const newEnd = this._timeToMinutes(newTask.endTime);
    const existingStart = this._timeToMinutes(existingTask.startTime);
    const existingEnd = this._timeToMinutes(existingTask.endTime);

    return !(newEnd <= existingStart || newStart >= existingEnd);
  }

  // Schedule a task - O(1)
  scheduleTask(task) {
    const taskKey = `${task.date}_${task.building}_${task.venue}`;
    this.scheduledTasks.set(taskKey, task);
  }

  // Calculate task priority based on multiple factors
  _calculatePriority(task) {
    let priority = 0;
    
    // Priority based on maintenance type
    const typeWeights = {
      'Electrical': 1,
      'Plumbing': 2,
      'HVAC': 1,
      'Cleaning': 3,
      'Furniture': 4
    };
    priority += typeWeights[task.maintenanceType] || 5;

    // Priority based on building
    const buildingWeights = {
      'Main Building': 1,
      'Science Block': 2,
      'Library': 2,
      'Student Center': 3,
      'Sports Complex': 3
    };
    priority += buildingWeights[task.building] || 5;

    // Add time-based priority
    const currentDate = new Date();
    const taskDate = new Date(task.date);
    const daysDiff = Math.ceil((taskDate - currentDate) / (1000 * 60 * 60 * 24));
    priority += Math.max(0, daysDiff);

    return priority;
  }

  _timeToMinutes(time) {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  }
}
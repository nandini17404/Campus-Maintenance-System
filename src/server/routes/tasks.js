import express from 'express';
import Task from '../models/Task.js';
import { TaskScheduler } from '../utils/TaskScheduler.js';

const router = express.Router();
const scheduler = new TaskScheduler();

router.post('/', async (req, res) => {
  try {
    const task = req.body;
    
    if (scheduler.hasConflict(task)) {
      return res.status(409).json({ error: 'Time slot conflict detected' });
    }

    scheduler.addTask(task);
    scheduler.scheduleTask(task);
    
    const newTask = new Task(task);
    await newTask.save();

    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find().sort({ priority: 1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.patch('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const task = await Task.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
    
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
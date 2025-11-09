import express from 'express';
import User from '../models/User.js';
import Task from '../models/Task.js';
import Ticket from '../models/Ticket.js';
import WorkerRequest from '../models/WorkerRequest.js';
import Worker from '../models/Worker.js';

const router = express.Router();

// Get all database statistics
router.get('/stats', async (req, res) => {
  try {
    const stats = {
      users: await User.countDocuments(),
      tasks: await Task.countDocuments(),
      tickets: await Ticket.countDocuments(),
      workers: await Worker.countDocuments(),
      requests: await WorkerRequest.countDocuments()
    };
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all users
router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all tasks with details
router.get('/tasks', async (req, res) => {
  try {
    const tasks = await Task.find().sort('-createdAt');
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all tickets with details
router.get('/tickets', async (req, res) => {
  try {
    const tickets = await Ticket.find().sort('-createdAt');
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all worker requests with details
router.get('/requests', async (req, res) => {
  try {
    const requests = await WorkerRequest.find().sort('-createdAt');
    res.json(requests);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
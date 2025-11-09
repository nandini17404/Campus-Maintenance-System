import express from 'express';
import Worker from '../models/Worker.js';
import WorkerRequest from '../models/WorkerRequest.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { specialization } = req.query;
    const query = specialization ? { specialization } : {};
    const workers = await Worker.find(query);
    res.json(workers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/requests', async (req, res) => {
  try {
    const request = new WorkerRequest(req.body);
    await request.save();
    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/requests/:workerId', async (req, res) => {
  try {
    const requests = await WorkerRequest.find({ workerId: req.params.workerId });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.patch('/requests/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status, response } = req.body;
    
    const request = await WorkerRequest.findByIdAndUpdate(
      id,
      { status, response },
      { new: true }
    );
    
    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    res.json(request);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
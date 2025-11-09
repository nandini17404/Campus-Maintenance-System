import mongoose from 'mongoose';

const workerRequestSchema = new mongoose.Schema({
  workerId: { type: String, required: true },
  workerName: { type: String, required: true },
  userId: { type: String, required: true },
  userName: { type: String, required: true },
  date: { type: Date, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  message: { type: String, required: true },
  maintenanceType: { type: String, required: true },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  response: String
}, { timestamps: true });

export default mongoose.model('WorkerRequest', workerRequestSchema);
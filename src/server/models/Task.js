import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  createdBy: { type: String, required: true },
  date: { type: Date, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  maintenanceType: { type: String, required: true },
  building: { type: String, required: true },
  venue: { type: String, required: true },
  description: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  priority: {
    type: Number,
    default: 1
  }
}, { timestamps: true });

export default mongoose.model('Task', taskSchema);
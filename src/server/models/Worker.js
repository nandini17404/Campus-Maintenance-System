import mongoose from 'mongoose';

const workerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  workerId: { type: String, required: true, unique: true },
  specialization: { 
    type: String,
    enum: ['Plumbing', 'Electrical', 'HVAC', 'Cleaning', 'Furniture Repair'],
    required: true
  },
  experience: { type: String, required: true },
  rating: { type: Number, default: 4.0 },
  available: { type: Boolean, default: true },
  schedule: [{
    date: Date,
    startTime: String,
    endTime: String
  }]
}, { timestamps: true });

export default mongoose.model('Worker', workerSchema);
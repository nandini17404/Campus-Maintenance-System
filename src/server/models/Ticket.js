import mongoose from 'mongoose';

const ticketSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['pending', 'resolved'],
    default: 'pending'
  },
  date: { type: Date, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  createdBy: { type: String, required: true },
  response: String
}, { timestamps: true });

export default mongoose.model('Ticket', ticketSchema);
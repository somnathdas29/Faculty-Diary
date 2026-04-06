import mongoose from 'mongoose';

const remarkSchema = new mongoose.Schema({
  facultyId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  scheduleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Schedule', required: true },
  date: { type: Date, required: true },
  status: { type: String, enum: ['Conducted', 'Cancelled', 'Extra'], required: true },
  topicsCovered: { type: String },
  attendanceCount: { type: Number },
  notes: { type: String },
}, { timestamps: true });

const Remark = mongoose.model('Remark', remarkSchema);
export default Remark;

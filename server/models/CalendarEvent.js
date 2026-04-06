import mongoose from 'mongoose';

const calendarEventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: { type: Date, required: true },
  endDate: { type: Date, required: true },
  category: { type: String, enum: ['Holiday', 'Exam Date', 'Result Day', 'Faculty Meeting', 'Cultural Event', 'Semester Start', 'Semester End', 'Other'], required: true },
  description: { type: String },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  isPersonal: { type: Boolean, default: false },
  facultyId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // Only set if isPersonal is true
}, { timestamps: true });

const CalendarEvent = mongoose.model('CalendarEvent', calendarEventSchema);
export default CalendarEvent;

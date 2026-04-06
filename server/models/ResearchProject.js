import mongoose from 'mongoose';

const milestoneSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: { type: Date, required: true },
  completed: { type: Boolean, default: false }
});

const researchProjectSchema = new mongoose.Schema({
  facultyId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  domain: { type: String, required: true },
  startDate: { type: Date, required: true },
  mentor: { type: String },
  status: { type: String, enum: ['Ongoing', 'Under Review', 'Published'], default: 'Ongoing' },
  milestones: [milestoneSchema],
  documentLink: { type: String }
}, { timestamps: true });

const ResearchProject = mongoose.model('ResearchProject', researchProjectSchema);
export default ResearchProject;

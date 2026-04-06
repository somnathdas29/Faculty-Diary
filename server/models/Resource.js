import mongoose from 'mongoose';

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  link: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['Document', 'Link', 'Video', 'Textbook', 'Research Paper', 'Other'],
    default: 'Link'
  },
  facultyId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tags: [String],
}, { timestamps: true });

const Resource = mongoose.model('Resource', resourceSchema);
export default Resource;

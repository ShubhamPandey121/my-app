import mongoose from 'mongoose';

const PolicySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  category: String,
  date: Date,
  status: String,
  ministry: String,
  budget: String,
  duration: String,
  beneficiaries: String,
  objectives: [String],
  keyFeatures: [{
    title: String,
    description: String,
    impact: String
  }],
  expectedOutcomes: [String],
  challenges: [String],
  timeline: [{
    phase: String,
    activities: String
  }],
  stakeholders: [String],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.models.Policy || mongoose.model('Policy', PolicySchema);

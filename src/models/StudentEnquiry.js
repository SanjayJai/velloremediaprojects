import mongoose from 'mongoose';

const StudentEnquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true, index: true },
    phone: { type: String, required: true, trim: true, index: true },
    collegeName: { type: String, required: true, trim: true },
    department: { type: String, default: 'CSE / IT', index: true },
    degree: { type: String, default: 'BE / BTech' },
    city: { type: String, default: 'Vellore', index: true },
    projectSlug: { type: String, default: '' },
    projectTitle: { type: String, default: 'Final Year Project & Internship' },
    category: { type: String, default: 'AI & Machine Learning', index: true },
    preferredTech: { type: String, default: '' },
    teamType: { type: String, enum: ['individual', 'group'], default: 'individual' },
    requestType: { type: String, default: 'abstract' },
    message: { type: String, default: '' },
    consent: { type: Boolean, default: true },
    bookingCode: { type: String, required: true, index: true },
    sourceSite: { type: String, default: 'projects.velloremedia.in' },
    status: {
      type: String,
      enum: ['new', 'abstract-sent', 'offer-letter-issued', 'completed', 'Contacted', 'Interested', 'Follow-up', 'Converted', 'Not Interested'],
      default: 'new',
      index: true,
    },
    adminNotes: { type: String, default: '' },
    followUpDate: { type: String, default: '' },
    emailSent: { type: Boolean, default: false },
    emailNote: { type: String, default: '' },
  },
  { timestamps: true },
);

export const StudentEnquiry =
  mongoose.models.StudentEnquiry ||
  mongoose.model('StudentEnquiry', StudentEnquirySchema, 'student_enquiries');

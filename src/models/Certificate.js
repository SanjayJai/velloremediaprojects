import mongoose from 'mongoose';

const CertificateSchema = new mongoose.Schema(
  {
    certificateCode: { type: String, required: true, unique: true, uppercase: true, trim: true },
    studentName: { type: String, required: true, trim: true },
    collegeName: { type: String, required: true, trim: true },
    projectTitle: { type: String, required: true, trim: true },
    type: { type: String, default: 'Internship Offer Letter & Completion Certificate' },
    issuedDate: { type: String, default: '' },
    status: { type: String, default: 'verified' },
  },
  { timestamps: true },
);

export const Certificate =
  mongoose.models.Certificate ||
  mongoose.model('Certificate', CertificateSchema, 'student_certificates');

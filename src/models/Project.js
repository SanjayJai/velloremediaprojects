import mongoose from 'mongoose';

const ProjectSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, default: 'Web Development', index: true },
    badge: { type: String, default: 'Trending Project' },
    degreeSuitability: { type: String, default: 'BE / BTech / MCA / BCA' },
    department: { type: String, default: 'Computer Science Engineering', index: true },
    individualPrice: { type: String, default: '₹2,999' },
    groupPrice: { type: String, default: '₹5,999' },
    techStack: { type: [String], default: [] },
    shortSummary: { type: String, default: '' },
    abstract: { type: String, default: '' },
    problemStatement: { type: String, default: '' },
    proposedSystem: { type: String, default: '' },
    objectives: { type: [String], default: [] },
    features: { type: [String], default: [] },
    learningOutcomes: { type: [String], default: [] },
    deliverables: { type: [String], default: [] },
    images: { type: [String], default: [] },
    demoVideoUrl: { type: String, default: '' },
    documentationAvailable: { type: Boolean, default: true },
    internshipAvailable: { type: Boolean, default: true },
    seoTitle: { type: String, default: '' },
    seoDescription: { type: String, default: '' },
    canonicalUrl: { type: String, default: '' },
    ogImage: { type: String, default: '' },
    status: { type: String, enum: ['draft', 'review', 'published'], default: 'published', index: true },
    indexable: { type: Boolean, default: true, index: true },
    featured: { type: Boolean, default: false },
    viewsCount: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export const Project =
  mongoose.models.Project || mongoose.model('Project', ProjectSchema, 'projects_catalog');

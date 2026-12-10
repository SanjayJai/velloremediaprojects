import { DEFAULT_PROJECTS_CATALOG } from '@/data/projects-catalog';
import { connectMongoose, isMongoConfigured } from '@/lib/mongoose';
import { Project } from '@/models/Project';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!isMongoConfigured()) {
    return NextResponse.json({ ok: true, projects: DEFAULT_PROJECTS_CATALOG });
  }

  try {
    await connectMongoose();
    const customDocs = await Project.find({ status: { $ne: 'draft' } })
      .sort({ createdAt: -1 })
      .lean();

    const customProjects = customDocs.map((doc) => ({
      slug: String(doc.slug ?? ''),
      title: String(doc.title ?? ''),
      category: doc.category || 'Web Development',
      badge: String(doc.badge ?? 'Trending Project'),
      degreeSuitability: String(doc.degreeSuitability ?? 'BE / BTech / MCA / BCA'),
      individualPrice: String(doc.individualPrice ?? '₹2,999'),
      groupPrice: String(doc.groupPrice ?? '₹5,999'),
      techStack: Array.isArray(doc.techStack) ? doc.techStack : [],
      shortSummary: String(doc.shortSummary ?? ''),
      abstract: String(doc.abstract ?? ''),
      problemStatement: String(doc.problemStatement ?? ''),
      proposedSystem: String(doc.proposedSystem ?? ''),
      deliverables: Array.isArray(doc.deliverables) ? doc.deliverables : [],
      featured: Boolean(doc.featured),
    }));

    const existingSlugs = new Set(customProjects.map((p) => p.slug));
    const merged = [...customProjects, ...DEFAULT_PROJECTS_CATALOG.filter((p) => !existingSlugs.has(p.slug))];
    return NextResponse.json({ ok: true, projects: merged });
  } catch {
    return NextResponse.json({ ok: true, projects: DEFAULT_PROJECTS_CATALOG });
  }
}

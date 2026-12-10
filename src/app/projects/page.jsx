import ProjectCatalogClient from '@/components/ProjectCatalogClient';
import StudentEnquiryForm from '@/components/StudentEnquiryForm';
import { DEFAULT_PROJECTS_CATALOG } from '@/data/projects-catalog';
import { connectMongoose, isMongoConfigured } from '@/lib/mongoose';
import { Project } from '@/models/Project';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'All Final Year Projects (AI, Robotics, Java, Web & Mobile) | VelloreMedia Projects',
  description:
    'Browse final-year AI, Robotics & IoT, Java Spring Boot, Web & Mobile App projects starting ₹2,999 (Individual) and ₹5,999 (Group) across Tamil Nadu.',
  alternates: {
    canonical: '/projects',
  },
  robots: {
    index: true,
    follow: true,
  },
};

async function getProjects() {
  if (!isMongoConfigured()) {
    return DEFAULT_PROJECTS_CATALOG;
  }
  try {
    await connectMongoose();
    const docs = await Project.find({ status: { $ne: 'draft' } }).sort({ createdAt: -1 }).lean();
    const custom = docs.map((doc) => ({
      slug: String(doc.slug ?? ''),
      title: String(doc.title ?? ''),
      category: doc.category || 'Web Development',
      badge: String(doc.badge ?? 'Trending'),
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
    const slugs = new Set(custom.map((p) => p.slug));
    return [...custom, ...DEFAULT_PROJECTS_CATALOG.filter((p) => !slugs.has(p.slug))];
  } catch {
    return DEFAULT_PROJECTS_CATALOG;
  }
}

export default async function ProjectsCatalogPage({ searchParams }) {
  const resolvedParams = await searchParams;
  const category = resolvedParams?.category || 'All';
  const q = resolvedParams?.q || '';
  const projects = await getProjects();

  return (
    <main className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-3">
        <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
          VelloreMedia Project Catalog
        </span>
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
          Final-Year College Internship Projects
        </h1>
        <p className="max-w-3xl text-sm text-slate-600 sm:text-base">
          Filter by domain, view full project abstracts &amp; overviews, and request your abstract or book a slot
          starting <strong>₹2,999 (Individual)</strong> or <strong>₹5,999 (Group)</strong>.
        </p>
      </div>

      <ProjectCatalogClient initialProjects={projects} initialCategory={category} initialQuery={q} />

      <section id="request-abstract" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mx-auto max-w-2xl space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">Need a Custom Topic or IEEE Base Paper?</h2>
          <p className="text-sm text-slate-600">
            Submit your college &amp; department details below—our team will contact you within 30 minutes with
            matching abstracts and internship Offer Letter details.
          </p>
          <StudentEnquiryForm />
        </div>
      </section>
    </main>
  );
}

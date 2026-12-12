import DomainIcon from '@/components/DomainIcon';
import StudentEnquiryForm from '@/components/StudentEnquiryForm';
import { DEFAULT_PROJECTS_CATALOG, getCategorySlug } from '@/data/projects-catalog';
import { TN_COLLEGE_HUBS } from '@/data/tn-college-hubs';
import { connectMongoose, isMongoConfigured } from '@/lib/mongoose';
import { buildBreadcrumbSchema, buildProjectSchema } from '@/lib/seo-schema';
import { Project } from '@/models/Project';
import { CheckCircle2, GraduationCap, MapPin } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

async function findProject(slug) {
  if (isMongoConfigured()) {
    try {
      await connectMongoose();
      const doc = await Project.findOne({ slug, status: { $ne: 'draft' } }).lean();
      if (doc) {
        return {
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
        };
      }
    } catch {
      // fallback below
    }
  }
  return DEFAULT_PROJECTS_CATALOG.find((p) => p.slug === slug) ?? null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await findProject(slug);
  if (!project) {
    return { title: 'Project Not Found | VelloreMedia Projects' };
  }
  return {
    title: `${project.title} — Abstract, Source Code & Internship | VelloreMedia`,
    description: `${project.shortSummary} Starting ${project.individualPrice} (Individual) / ${project.groupPrice} (Group) with Offer Letter & Completion Certificate.`,
    alternates: {
      canonical: `/projects/${slug}`,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = await findProject(slug);
  if (!project) {
    notFound();
  }

  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Projects', url: '/projects' },
    { name: project.category, url: `/category/${getCategorySlug(project.category)}` },
    { name: project.title, url: `/projects/${project.slug}` },
  ]);
  const projectJsonLd = buildProjectSchema(project);

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }} />
      <div className="mb-6 text-xs text-slate-500">
        <Link href="/" className="hover:text-blue-700">Home</Link> /{' '}
        <Link href="/projects" className="hover:text-blue-700">Projects</Link> /{' '}
        <span className="text-slate-800">{project.title}</span>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <div className="space-y-3 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <DomainIcon category={project.category} />
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
                  {project.category}
                </span>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                {project.badge}
              </span>
            </div>

            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">{project.title}</h1>
            <p className="text-sm text-slate-600 sm:text-base">{project.shortSummary}</p>

            <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-3">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-[11px] text-slate-500">Individual Price</p>
                <p className="text-lg font-bold text-slate-900">{project.individualPrice}</p>
              </div>
              <div className="rounded-xl bg-blue-50 p-3">
                <p className="text-[11px] text-blue-800">Group Price (Batch)</p>
                <p className="text-lg font-bold text-blue-900">{project.groupPrice}</p>
              </div>
              <div className="col-span-2 rounded-xl bg-slate-50 p-3 sm:col-span-1">
                <p className="flex items-center gap-1 text-[11px] text-slate-500">
                  <GraduationCap className="size-3.5 text-blue-700" />
                  <span>Eligible Degrees</span>
                </p>
                <p className="mt-0.5 text-xs font-semibold text-slate-800">{project.degreeSuitability}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2">
              {project.techStack.map((tech) => (
                <span key={tech} className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-slate-900">Project Abstract</h2>
              <p className="text-sm leading-relaxed text-slate-700">{project.abstract}</p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-4">
                <h3 className="text-sm font-bold text-slate-900">Problem Statement</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{project.problemStatement}</p>
              </div>
              <div className="rounded-2xl bg-blue-50 p-4">
                <h3 className="text-sm font-bold text-blue-900">Proposed System</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{project.proposedSystem}</p>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-bold text-slate-900">Complete Student Deliverables</h3>
              <ul className="space-y-2">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-blue-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-1.5 text-base font-bold text-slate-900">
                <MapPin className="size-4 text-blue-700" />
                <span>Book This {project.category} Project Across Tamil Nadu (21 Cities)</span>
              </h3>
              <Link href="/projects-in" className="text-xs font-semibold text-blue-800 hover:underline">
                View Tamil Nadu Hub →
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {TN_COLLEGE_HUBS.map((hub) => (
                <Link
                  key={hub.slug}
                  href={`/projects-in/${hub.slug}/${getCategorySlug(project.category)}`}
                  className="rounded-full border border-slate-200 px-3.5 py-1.5 text-xs font-medium text-slate-700 hover:border-blue-700 hover:text-blue-800">
                  {project.category} in {hub.city} →
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div id="request-abstract" className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg sm:p-7">
            <span className="text-xs font-semibold tracking-wider text-blue-800 uppercase">
              Free Abstract &amp; Offer Letter Booking
            </span>
            <h2 className="mt-1 text-xl font-bold text-slate-900">Request This Project</h2>
            <p className="mt-1 mb-5 text-xs text-slate-600">
              Includes Official Internship Offer Letter (Letterhead), Source Code, Report, PPT &amp; Completion
              Certificate.
            </p>
            <StudentEnquiryForm
              defaultProjectTitle={project.title}
              defaultProjectSlug={project.slug}
              defaultCategory={project.category}
            />
          </div>
        </div>
      </div>
    </main>
  );
}

import ProjectCatalogClient from '@/components/ProjectCatalogClient';
import StudentEnquiryForm from '@/components/StudentEnquiryForm';
import { DEFAULT_PROJECTS_CATALOG } from '@/data/projects-catalog';
import { TECHNOLOGIES_LIST } from '@/data/taxonomies';
import { buildBreadcrumbSchema, buildServiceSchema } from '@/lib/seo-schema';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return TECHNOLOGIES_LIST.map((t) => ({ techSlug: t.slug }));
}

export async function generateMetadata({ params }) {
  const { techSlug } = await params;
  const tech = TECHNOLOGIES_LIST.find((t) => t.slug === techSlug);
  if (!tech) {
    return { title: 'Technology Projects | VelloreMedia' };
  }
  return {
    title: `${tech.name} Final Year Internship Projects in Tamil Nadu | VelloreMedia`,
    description: `Explore ${tech.name} (${tech.group}) final-year college internship projects starting ₹2,999 with source code, report, PPT, Offer Letter & Completion Certificate.`,
    alternates: {
      canonical: `/technology/${tech.slug}`,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function TechnologyProjectsPage({ params }) {
  const { techSlug } = await params;
  const tech = TECHNOLOGIES_LIST.find((t) => t.slug === techSlug);
  if (!tech) {
    notFound();
  }

  const matched = DEFAULT_PROJECTS_CATALOG.filter(
    (p) =>
      p.techStack.join(' ').toLowerCase().includes(tech.matchToken.toLowerCase()) ||
      p.category.toLowerCase().includes(tech.matchToken.toLowerCase()),
  );

  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Projects', url: '/projects' },
    { name: tech.name, url: `/technology/${tech.slug}` },
  ]);
  const serviceJsonLd = buildServiceSchema({
    name: `${tech.name} Final Year & Internship Projects`,
    description: `${tech.name} (${tech.group}) college projects with full source code, report, PPT, Offer Letter & Completion Certificate.`,
    url: `/technology/${tech.slug}`,
  });

  return (
    <main className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <div className="text-xs text-slate-500">
        <Link href="/" className="hover:text-blue-700">Home</Link> /{' '}
        <Link href="/projects" className="hover:text-blue-700">Projects</Link> /{' '}
        <span className="text-slate-800">{tech.name}</span>
      </div>

      <section className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
            {tech.group} · Starting ₹2,999
          </span>
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            {tech.name} Final-Year Internship Projects
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            Industry-ready {tech.name} college projects with complete working code, abstract, report, PPT, Official
            Internship Offer Letter, and Completion Certificate across Tamil Nadu.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 lg:col-span-5">
          <h2 className="mb-3 text-lg font-bold text-slate-900">Request {tech.name} Abstract</h2>
          <StudentEnquiryForm defaultProjectTitle={`${tech.name} Final-Year Internship Project`} />
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900">{tech.name} Project Catalog</h2>
        <ProjectCatalogClient initialProjects={matched.length ? matched : DEFAULT_PROJECTS_CATALOG} />
      </section>
    </main>
  );
}

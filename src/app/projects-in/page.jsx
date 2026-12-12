import DomainIcon from '@/components/DomainIcon';
import FaqAccordion from '@/components/FaqAccordion';
import StudentEnquiryForm from '@/components/StudentEnquiryForm';
import { CATEGORY_META_LIST, DEFAULT_PROJECTS_CATALOG } from '@/data/projects-catalog';
import { TN_COLLEGE_HUBS } from '@/data/tn-college-hubs';
import { buildBreadcrumbSchema, buildFaqSchema, buildServiceSchema } from '@/lib/seo-schema';
import { ArrowRight, GraduationCap, MapPin } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Tamil Nadu College Projects Hub — 21 Cities (Vellore, Chennai, Coimbatore, Madurai) | VelloreMedia',
  description:
    'Explore final-year college projects and internship project ideas across 21 Tamil Nadu cities including Vellore, Chennai, Coimbatore, Madurai, Trichy & Salem. AI, Robotics & IoT, Java, Web & Mobile Apps starting ₹2,999.',
  keywords: [
    'College Projects in Tamil Nadu',
    'College Projects in Vellore',
    'Final Year Projects in Chennai',
    'Final Year Projects in Coimbatore',
    'Internship Projects Tamil Nadu',
    'Robotics IoT Projects Tamil Nadu',
  ],
  alternates: {
    canonical: '/projects-in',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const HUB_FAQS = [
  {
    question: 'Which Tamil Nadu cities are supported for college final-year internship projects?',
    answer:
      'We support all 21 major Tamil Nadu college hubs: Vellore, Chennai, Coimbatore, Madurai, Tiruchirappalli, Salem, Erode, Tirunelveli, Thanjavur, Kanchipuram, Tiruppur, Hosur, Dindigul, Karur, Namakkal, Cuddalore, Villupuram, Krishnagiri, Thoothukudi, Sivakasi, and Thiruvallur.',
  },
  {
    question: 'Do all Tamil Nadu students get the Official Internship Offer Letter and Completion Certificate?',
    answer:
      'Yes. Whether you study in Vellore, Chennai, Coimbatore, or any other Tamil Nadu district, every registered student receives an Official Internship Offer Letter on VelloreMedia letterhead and a verifiable Completion Certificate.',
  },
  {
    question: 'Can we book a Robotics & IoT or AI project from outside Vellore?',
    answer:
      'Yes. Software projects (AI/ML, Java, Web, Mobile, Data Science, Cloud, Cybersecurity, PHP) include live 1-on-1 remote setup and code walkthroughs, and Robotics & IoT hardware kits can be shipped across Tamil Nadu with full circuit & code explanation.',
  },
];

export default function TamilNaduHubPage() {
  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Tamil Nadu College Projects Hub', url: '/projects-in' },
  ]);
  const serviceJsonLd = buildServiceSchema({
    name: 'Tamil Nadu Final Year College & Internship Projects',
    description: metadata.description,
    url: '/projects-in',
    areaServed: 'Tamil Nadu, India',
  });
  const faqJsonLd = buildFaqSchema(HUB_FAQS);

  return (
    <main className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}

      {/* Breadcrumb */}
      <div className="text-xs text-slate-500">
        <Link href="/" className="hover:text-blue-700">
          Home
        </Link>{' '}
        / <span className="text-slate-800">Tamil Nadu College Projects Hub (21 Cities)</span>
      </div>

      {/* Hero */}
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
        <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-800">
          <MapPin className="size-3.5" /> Statewide Tamil Nadu Hub · 21 College Cities · 9 Technical Domains
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Final Year College &amp; Internship Projects Across Tamil Nadu
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          Select your city below to explore local <strong>college project support</strong>,{' '}
          <strong>final year project ideas</strong>, and <strong>internship project programs</strong> across{' '}
          <strong>Vellore, Chennai, Coimbatore, Madurai, Trichy, Salem</strong>, and 15 more Tamil Nadu education
          hubs. Individual projects start at <strong>₹2,999</strong> and Group Batches at <strong>₹5,999</strong>.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/projects-in/vellore"
            className="inline-flex items-center gap-2 rounded-full bg-blue-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-900">
            Vellore College Projects <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/project-ideas"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-blue-300 hover:bg-blue-50">
            Browse Final Year Project Ideas
          </Link>
          <Link
            href="/internships"
            className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/70 px-5 py-2.5 text-sm font-semibold text-blue-800 transition hover:bg-blue-100">
            Internship &amp; Certificate Details
          </Link>
        </div>
      </section>

      {/* All 21 Cities Directory */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            All 21 Tamil Nadu Cities — College &amp; Domain Directory
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Every city hub connects directly to all 9 engineering &amp; CS project domains including Robotics &amp; IoT,
            AI &amp; ML, Java, Web, Mobile Apps, Data Science, Cybersecurity, Cloud &amp; PHP Laravel.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TN_COLLEGE_HUBS.map((hub) => (
            <div
              key={hub.slug}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-blue-300">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-800">
                      <MapPin className="size-3.5" /> {hub.district}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-slate-900">
                      <Link href={`/projects-in/${hub.slug}`} className="hover:text-blue-800 hover:underline">
                        College &amp; IEEE Projects in {hub.city}
                      </Link>
                    </h3>
                  </div>
                  <GraduationCap className="size-5 shrink-0 text-slate-400" />
                </div>
                <p className="mt-1.5 text-xs text-slate-500">
                  Campuses: {hub.nearbyColleges?.slice(0, 3).join(', ') || hub.popularCollegesFocus}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {CATEGORY_META_LIST.slice(0, 6).map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/projects-in/${hub.slug}/${cat.slug}`}
                      className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-800">
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-3">
                <Link
                  href={`/projects-in/${hub.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-800 hover:underline">
                  View All 9 Domains in {hub.city} <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Connect Featured Projects to Cities */}
      <section className="rounded-3xl border border-slate-200 bg-white p-8">
        <h2 className="text-xl font-bold text-slate-900">Popular Projects Connected Across Tamil Nadu</h2>
        <p className="mt-1 text-sm text-slate-600">
          Pick any ready project below to inspect its abstract, deliverables, and city-wise availability.
        </p>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DEFAULT_PROJECTS_CATALOG.slice(0, 8).map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-blue-400 hover:bg-white">
              <div className="flex items-center gap-2.5">
                <DomainIcon category={project.category} />
                <span className="text-[11px] font-semibold text-blue-800">{project.category}</span>
              </div>
              <h3 className="mt-2.5 line-clamp-2 text-sm font-bold text-slate-900 group-hover:text-blue-800">
                {project.title}
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                {project.individualPrice} Individual · {project.groupPrice} Group
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Tamil Nadu College Projects — FAQs</h2>
        <FaqAccordion items={HUB_FAQS} />
      </section>

      {/* Enquiry Form */}
      <section id="request-abstract" className="scroll-mt-24">
        <StudentEnquiryForm defaultProjectTitle="Tamil Nadu College Internship Project Enquiry" />
      </section>
    </main>
  );
}

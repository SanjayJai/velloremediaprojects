import DomainIcon from '@/components/DomainIcon';
import FaqAccordion from '@/components/FaqAccordion';
import HeroSearch from '@/components/HeroSearch';
import ProjectCatalogClient from '@/components/ProjectCatalogClient';
import Reveal from '@/components/Reveal';
import StudentEnquiryForm from '@/components/StudentEnquiryForm';
import { CATEGORY_META_LIST, DEFAULT_PROJECTS_CATALOG } from '@/data/projects-catalog';
import { TN_COLLEGE_HUBS } from '@/data/tn-college-hubs';
import { Award, CheckCircle2, Code2, FileCheck2, MapPin, Presentation, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const HOME_FAQS = [
  {
    question: 'Is this a job internship or a college final-year internship project program?',
    answer:
      'We specialize exclusively in College Final-Year Internship Projects for BE, BTech, MCA, BCA, and BSc students. Every student receives a working project, full source code, abstract, report, PPT, Official Internship Offer Letter (on VelloreMedia letterhead), and a verifiable Completion Certificate for college credit.',
  },
  {
    question: 'What is the pricing for Individual vs Group college internship projects?',
    answer:
      'Individual internship projects start at ₹2,999, and Group Batch projects (2–4 students) start at ₹5,999 total. Both include source code, documentation, Offer Letter, Completion Certificate, and viva guidance.',
  },
  {
    question: 'How quickly will we receive our abstract after registering?',
    answer:
      'Once you submit your project request, our technical mentor contacts you within 30 minutes via phone/WhatsApp and sends the requested abstract and booking details to your email.',
  },
  {
    question: 'Do you support Internship Projects across all 20+ Tamil Nadu college cities?',
    answer:
      'Yes. Vellore students can visit us in person or join online, and students across Chennai, Coimbatore, Madurai, Trichy, Salem, Erode, Tirunelveli, Thanjavur, Kanchipuram, Tiruppur, Hosur, and all listed Tamil Nadu hubs receive full live 1-on-1 online setup and viva mentoring.',
  },
];

const DEPARTMENTS_PREVIEW = [
  { label: 'Computer Science (CSE)', slug: 'computer-science-engineering' },
  { label: 'Information Technology (IT)', slug: 'information-technology' },
  { label: 'AI & Data Science', slug: 'ai-and-data-science' },
  { label: 'ECE & Embedded IoT', slug: 'electronics-and-communication' },
  { label: 'MCA', slug: 'mca' },
  { label: 'BCA', slug: 'bca' },
];

const CATEGORY_IMAGE_MAP = {
  'ai-machine-learning': '/velloremedia/services/business-growth-consulting-velloremedia.webp',
  'robotics-iot': '/velloremedia/services/custom-software-development-velloremedia.png',
  'java-spring-boot': '/velloremedia/home/velloremedia-custom-software-crm-vellore.webp',
  'web-development': '/velloremedia/home/velloremedia-website-development-ecommerce-vellore.webp',
  'mobile-apps': '/velloremedia/home/velloremedia-mobile-app-development-vellore.webp',
  'data-science-analytics': '/velloremedia/home/velloremedia-local-seo-growth-analytics-tamil-nadu.webp',
  'cybersecurity-blockchain': '/velloremedia/services/seo-local-seo-velloremedia.webp',
  'cloud-computing-devops': '/velloremedia/services/digital-marketing-velloremedia.webp',
  'php-laravel': '/velloremedia/services/website-development-velloremedia-tamil-nadu.jpg',
};

const WORK_SHOWCASE_PREVIEWS = [
  {
    img: '/velloremedia/work/velloremedia-showcase-cms-portal.png',
    title: 'Enterprise CRM & Billing Web Portal',
    tag: 'Web & Java Full-Stack',
  },
  {
    img: '/velloremedia/work/velloremedia-showcase-school-management-erp.png',
    title: 'Institution & Campus ERP System',
    tag: 'MCA / BE CSE Project',
  },
  {
    img: '/velloremedia/work/velloremedia-showcase-project-04.png',
    title: 'Healthcare & Medical Screening Portal',
    tag: 'AI / Healthcare Web',
  },
];

export default function HomePage() {
  const featured = DEFAULT_PROJECTS_CATALOG.filter((p) => p.featured);
  const nonFeatured = DEFAULT_PROJECTS_CATALOG.filter((p) => !p.featured);
  const catalogForHome = [...featured, ...nonFeatured];

  return (
    <main className="pb-20">
      {/* Main-Site Hero with Ambient Dot-Grid Pattern */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white pt-10 pb-16 sm:pt-14 sm:pb-20">
        <figure className="pointer-events-none absolute -top-5 left-1/2 z-0 h-full w-full max-w-[1365px] -translate-x-1/2 overflow-hidden opacity-75">
          <Image
            src="/images/ns-img-187.svg"
            alt="VelloreMedia ambient dot grid"
            width={1365}
            height={760}
            className="size-full object-cover"
          />
        </figure>

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="vm-animate-in space-y-6 lg:col-span-7">
            <span className="vm-badge-green">
              <ShieldCheck className="size-3.5" />
              <span>Internship Project in Chennai, Vellore &amp; All Tamil Nadu</span>
            </span>
            <h1 className="text-3xl leading-tight font-bold tracking-tight text-slate-900 sm:text-5xl">
              College Internship Projects &amp; Offer Letters Starting{' '}
              <span className="text-blue-800">₹2,999</span>
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Built for BE, BTech, MCA, BCA &amp; BSc students across Tamil Nadu. Pick trending{' '}
              <strong>AI, Robotics &amp; IoT, Java Spring Boot, Web &amp; Mobile App</strong> internship projects
              with source code, abstract, report, PPT, <strong>Official Offer Letter (Letterhead)</strong> &amp;{' '}
              <strong>Completion Certificate</strong>.
            </p>

            <HeroSearch />

            <div className="flex flex-wrap gap-3 pt-1">
              <div className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-2xs">
                <p className="text-[11px] font-medium text-slate-500">Individual Internship Project</p>
                <p className="text-lg font-bold text-slate-900">Starting ₹2,999</p>
              </div>
              <div className="rounded-2xl border border-blue-200 bg-blue-50/60 px-4 py-2.5 shadow-2xs">
                <p className="text-[11px] font-medium text-blue-800">Group Batch (2–4 Students)</p>
                <p className="text-lg font-bold text-blue-900">Starting ₹5,999</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-2xs">
                <p className="text-[11px] font-medium text-slate-500">College Credit Kit</p>
                <p className="text-sm font-bold text-slate-900">Offer Letter + Certificate</p>
              </div>
            </div>
          </div>

          <div
            id="request-abstract"
            className="vm-animate-in rounded-[28px] border border-slate-200/90 bg-white p-6 shadow-xl lg:col-span-5">
            <div className="mb-4 space-y-1">
              <span className="text-xs font-semibold tracking-wider text-blue-800 uppercase">
                Instant Abstract &amp; Offer Letter Request
              </span>
              <h2 className="text-xl font-bold text-slate-900">Get Project Abstract in 30 Minutes</h2>
            </div>
            <StudentEnquiryForm />
          </div>
        </div>
      </section>

      {/* Department Strip */}
      <section className="border-b border-slate-200 bg-white py-5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-wider text-slate-500 uppercase">Browse by Department:</span>
          <div className="flex flex-wrap gap-2">
            {DEPARTMENTS_PREVIEW.map((dept) => (
              <Link
                key={dept.slug}
                href={`/degree/${dept.slug}`}
                className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold text-slate-700 transition hover:border-blue-700 hover:bg-blue-50 hover:text-blue-800">
                {dept.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Domain Cards with Main-Site Visuals */}
      <Reveal className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="vm-badge-blue">Trending Engineering Domains</span>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Explore Internship Projects by Domain</h2>
          </div>
          <Link href="/projects" className="text-sm font-semibold text-blue-800 hover:underline">
            View Full Catalog →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORY_META_LIST.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="group flex flex-col justify-between overflow-hidden rounded-[22px] border border-slate-200 bg-white p-4 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-700 hover:shadow-md">
              <div className="space-y-3">
                <div className="overflow-hidden rounded-xl bg-slate-100">
                  <Image
                    src={CATEGORY_IMAGE_MAP[cat.slug] || '/images/hero-agency.jpg'}
                    alt={`${cat.name} Final Year Internship Projects`}
                    width={480}
                    height={280}
                    className="h-28 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <DomainIcon category={cat.name} />
                  <p className="text-sm font-bold text-slate-900 group-hover:text-blue-800">{cat.name}</p>
                </div>
                <p className="line-clamp-2 text-xs text-slate-600">{cat.overview}</p>
              </div>
              <p className="mt-3 text-xs font-semibold text-blue-800">From ₹2,999 · View Topics →</p>
            </Link>
          ))}
        </div>
      </Reveal>

      {/* Featured Project Catalog */}
      <Reveal className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="vm-badge-green">E-Commerce Project Store</span>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Trending Final-Year Projects &amp; Abstracts
            </h2>
            <p className="text-sm text-slate-600">
              Every project includes working source code, IEEE/base paper reference, project report, PPT, Official Offer
              Letter &amp; Completion Certificate.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/trending-projects"
              className="rounded-full bg-blue-800 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-950">
              All Trending 2026 →
            </Link>
            <Link
              href="/ieee-projects"
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-blue-400 hover:text-blue-800">
              IEEE Projects
            </Link>
            <Link
              href="/project-ideas"
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-blue-400 hover:text-blue-800">
              Project Ideas
            </Link>
          </div>
        </div>
        <ProjectCatalogClient initialProjects={catalogForHome} maxAllItems={9} />
      </Reveal>

      {/* Main-Site Style Dark Gradient Deliverables Banner (matching DownloadApp.tsx) */}
      <Reveal className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] bg-slate-950 px-6 py-14 text-white shadow-xl md:px-12">
          <figure className="pointer-events-none absolute top-[55%] left-1/2 w-full max-w-[1200px] -translate-x-1/2 rotate-[35deg] opacity-65 select-none">
            <Image
              src="/images/ns-img-537.png"
              alt="Decorative gradient backdrop"
              width={1200}
              height={600}
              className="size-full object-cover"
            />
          </figure>

          <div className="relative z-10 mb-10 space-y-3 text-center">
            <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold text-white backdrop-blur-md">
              College Credit &amp; Viva Guarantee
            </span>
            <h2 className="mx-auto max-w-3xl text-2xl font-bold sm:text-3xl">
              From Title Approval to Final Viva &amp; Verifiable Completion Certificate
            </h2>
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="space-y-2.5 rounded-[20px] border border-white/15 bg-white/10 p-6 backdrop-blur-md">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 uppercase">
                <FileCheck2 className="size-4" />
                <span>01 · Abstract &amp; Offer Letter</span>
              </span>
              <h3 className="text-lg font-bold">VelloreMedia Letterhead Offer</h3>
              <p className="text-sm text-slate-200">
                Receive your abstract for Review 0/1 approval plus an Official Internship Offer Letter on company
                letterhead for college submission.
              </p>
            </div>
            <div className="space-y-2.5 rounded-[20px] border border-white/15 bg-white/10 p-6 backdrop-blur-md">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 uppercase">
                <Code2 className="size-4" />
                <span>02 · Build &amp; Review 2 Demo</span>
              </span>
              <h3 className="text-lg font-bold">Code + Report + PPT + Live Setup</h3>
              <p className="text-sm text-slate-200">
                Clean working source code installed on your laptop, IEEE/base paper reference, formatted report, review
                slides, and module walkthroughs.
              </p>
            </div>
            <div className="space-y-2.5 rounded-[20px] border border-white/15 bg-white/10 p-6 backdrop-blur-md">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 uppercase">
                <Award className="size-4" />
                <span>03 · Final Viva &amp; Certificate</span>
              </span>
              <h3 className="text-lg font-bold">Completion Certificate + Online ID</h3>
              <p className="text-sm text-slate-200">
                Issued upon completion with a unique verification code colleges can verify anytime at{' '}
                <Link href="/verify" className="text-sky-300 underline">
                  /verify
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Real Interface Showcase Previews (using main-site work screenshots) */}
      <Reveal className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 space-y-1">
          <span className="vm-badge-blue">Live Build Quality</span>
          <h2 className="text-2xl font-bold text-slate-900">Real Project Architecture &amp; UI Standards</h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {WORK_SHOWCASE_PREVIEWS.map((shot) => (
            <div
              key={shot.title}
              className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-2xs transition hover:shadow-md">
              <Image
                src={shot.img}
                alt={shot.title}
                width={720}
                height={460}
                className="h-48 w-full object-cover"
              />
              <div className="p-4">
                <span className="text-[11px] font-semibold text-blue-800 uppercase">{shot.tag}</span>
                <p className="mt-1 text-base font-bold text-slate-900">{shot.title}</p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Student Outcomes */}
      <Reveal className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 rounded-3xl border border-slate-200 bg-white p-6 sm:grid-cols-3">
          {[
            {
              icon: Presentation,
              title: 'Review 0, 1, 2 & Final Viva Support',
              desc: 'We guide you through abstract approval, architecture PPTs, live demo execution, and external viva questions.',
            },
            {
              icon: CheckCircle2,
              title: '100% Working Source Code Handover',
              desc: 'Zero-error setup on your personal laptop in Tamil or English via in-person (Vellore) or live online mentoring.',
            },
            {
              icon: Award,
              title: 'Official Letterhead & Verifiable ID',
              desc: 'Every Offer Letter and Completion Certificate carries an official verification ID checkable online.',
            },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
                <item.icon className="size-5" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Tamil Nadu City Discovery Grid */}
      <Reveal className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 space-y-1">
          <span className="vm-badge-green">Tamil Nadu College Coverage</span>
          <h2 className="text-2xl font-bold text-slate-900">Internship Project Cities Across Tamil Nadu</h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TN_COLLEGE_HUBS.slice(0, 12).map((hub) => (
            <div
              key={hub.slug}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-blue-700 hover:shadow-sm">
              <div>
                <Link href={`/projects-in/${hub.slug}`} className="group block">
                  <p className="flex items-center gap-1 text-xs font-semibold text-blue-800">
                    <MapPin className="size-3.5" />
                    <span>{hub.city}, TN</span>
                  </p>
                  <h3 className="mt-1 text-sm font-bold text-slate-900 group-hover:text-blue-800">
                    Internship Project in {hub.city}
                  </h3>
                </Link>
                <p className="mt-1.5 line-clamp-2 text-[11px] text-slate-600">{hub.popularCollegesFocus}</p>
              </div>
              <div className="mt-3 flex flex-wrap gap-1 border-t border-slate-100 pt-2.5">
                {CATEGORY_META_LIST.slice(0, 3).map((c) => (
                  <Link
                    key={c.slug}
                    href={`/projects-in/${hub.slug}/${c.slug}`}
                    className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700 hover:bg-blue-800 hover:text-white">
                    {c.name.split(' ')[0]}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* FAQs */}
      <div className="mx-auto max-w-4xl px-4 pt-8 sm:px-6 lg:px-8">
        <FaqAccordion items={HOME_FAQS} />
      </div>

      {/* Bottom Deep-Blue CTA Banner (matching main site Section 11) */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] bg-gradient-to-r from-blue-800 via-blue-900 to-slate-950 p-8 text-white shadow-xl md:flex-row md:items-center md:p-12">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wider text-sky-300 uppercase">— GET STARTED TODAY —</p>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Ready to Book Your Final-Year Internship Project?
            </h2>
            <p className="max-w-xl text-sm text-slate-200">
              Individual projects start at ₹2,999 and Group batches at ₹5,999—with Official Offer Letter, source code,
              report, PPT &amp; Completion Certificate.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href="#request-abstract"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-blue-950 transition hover:bg-sky-100">
              Request Abstract →
            </a>
            <Link
              href="/projects"
              className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20">
              Browse Catalog
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

import { TN_COLLEGE_HUBS } from '@/data/tn-college-hubs';
import Image from 'next/image';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-white">
      <figure className="pointer-events-none absolute top-[-240px] right-[-320px] size-[600px] rotate-[-38deg] overflow-hidden opacity-45 select-none md:top-[-440px] md:right-[-560px] md:size-[1050px]">
        <Image
          src="/images/ns-img-524.png"
          alt="Decorative gradient background"
          width={1050}
          height={1050}
          className="h-full w-full object-cover"
        />
      </figure>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-8">
          <div className="space-y-4 md:col-span-6 lg:col-span-4">
            <Image
              src="/images/velloremedia-logo.png"
              alt="VelloreMedia Projects & Internships"
              width={210}
              height={48}
              className="h-11 w-auto object-contain"
            />
            <p className="text-sm font-semibold text-slate-900">Design. Develop. Grow Online.</p>
            <p className="text-sm leading-relaxed text-slate-600">
              Tamil Nadu college final-year &amp; IEEE internship projects—with Official Offer Letter on Letterhead,
              Complete Source Code, Report/PPT &amp; Verifiable Completion Certificate.
            </p>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700">
              <p className="font-semibold text-slate-900">VelloreMedia Projects · Tamil Nadu</p>
              <p className="mt-1">
                Email:{' '}
                <a href="mailto:velloremedia.official@gmail.com" className="font-semibold text-blue-800 hover:underline">
                  velloremedia.official@gmail.com
                </a>
              </p>
              <p className="mt-0.5">
                Instagram:{' '}
                <a
                  href="https://www.instagram.com/velloremedia.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue-800 hover:underline">
                  @velloremedia.in
                </a>
              </p>
            </div>
          </div>

          <div className="space-y-3 md:col-span-3 lg:col-span-2">
            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">Programs</p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li><Link href="/projects" className="hover:text-blue-800">All Projects</Link></li>
              <li><Link href="/trending-projects" className="hover:text-blue-800">Trending 2026</Link></li>
              <li><Link href="/ieee-projects" className="hover:text-blue-800">IEEE Projects</Link></li>
              <li><Link href="/project-ideas" className="hover:text-blue-800">Project Ideas</Link></li>
              <li><Link href="/internships" className="hover:text-blue-800">Internships</Link></li>
              <li><Link href="/projects-in" className="hover:text-blue-800">Tamil Nadu Hub</Link></li>
              <li><Link href="/verify" className="hover:text-blue-800">Verify Certificate</Link></li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-3 lg:col-span-2">
            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">Domains</p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li><Link href="/category/ai-machine-learning" className="hover:text-blue-800">AI &amp; ML</Link></li>
              <li><Link href="/category/robotics-iot" className="hover:text-blue-800">Robotics &amp; IoT</Link></li>
              <li><Link href="/category/java-spring-boot" className="hover:text-blue-800">Java &amp; Spring Boot</Link></li>
              <li><Link href="/category/web-development" className="hover:text-blue-800">Web Development</Link></li>
              <li><Link href="/category/mobile-apps" className="hover:text-blue-800">Mobile Apps</Link></li>
              <li><Link href="/category/data-science-analytics" className="hover:text-blue-800">Data Science</Link></li>
              <li><Link href="/category/cybersecurity-blockchain" className="hover:text-blue-800">Cybersecurity</Link></li>
              <li><Link href="/category/cloud-computing-devops" className="hover:text-blue-800">Cloud &amp; DevOps</Link></li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-12 lg:col-span-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                Tamil Nadu Cities ({TN_COLLEGE_HUBS.length})
              </p>
              <Link href="/projects-in" className="text-xs font-semibold text-blue-800 hover:underline">
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-slate-700 sm:grid-cols-3">
              {TN_COLLEGE_HUBS.map((hub) => (
                <Link key={hub.slug} href={`/projects-in/${hub.slug}`} className="truncate hover:text-blue-800">
                  {hub.city} Projects
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Vellore Media Digital Solutions. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/projects-in" className="hover:text-blue-800">Tamil Nadu Hub</Link>
            <Link href="/ieee-projects" className="hover:text-blue-800">IEEE Projects</Link>
            <Link href="/trending-projects" className="hover:text-blue-800">Trending 2026</Link>
            <Link href="/verify" className="hover:text-blue-800">Verify Certificate</Link>
            <a
              href="https://tools.velloremedia.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-800">
              Free CGPA &amp; Abstract Tools ↗
            </a>
            <a
              href="https://velloremedia.in/services"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-800">
              Web &amp; Software Agency ↗
            </a>
            <a href="https://velloremedia.in" target="_blank" rel="noopener noreferrer" className="hover:text-blue-800">
              velloremedia.in ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

'use client';

import { CATEGORY_META_LIST } from '@/data/projects-catalog';
import { ChevronDown, Menu, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [domainsOpen, setDomainsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-4 right-0 left-0 z-50 px-3 sm:px-5">
      <div
        className={`mx-auto flex w-full max-w-[1290px] items-center justify-between rounded-full border border-slate-200/80 px-4 py-2.5 backdrop-blur-[25px] transition-all duration-300 xl:py-2 ${
          isScrolled ? 'bg-white/95 shadow-md' : 'bg-white/85 shadow-xs'
        }`}>
        <Link href="/" className="flex items-center gap-2.5" aria-label="VelloreMedia Projects Home">
          <Image
            src="/images/velloremedia-logo.png"
            alt="VelloreMedia Projects & Internships"
            width={185}
            height={44}
            priority
            className="h-9 w-auto object-contain sm:h-10"
          />
          <span className="hidden rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-800 sm:inline-block">
            Projects
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 lg:flex" aria-label="Main navigation">
          <Link href="/" className="transition-colors hover:text-blue-800">
            Home
          </Link>
          <Link href="/projects" className="transition-colors hover:text-blue-800">
            All Projects
          </Link>
          <Link href="/project-ideas" className="transition-colors hover:text-blue-800">
            Project Ideas
          </Link>

          {/* Interactive Domains Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDomainsOpen(true)}
            onMouseLeave={() => setDomainsOpen(false)}>
            <button
              type="button"
              onClick={() => setDomainsOpen((v) => !v)}
              aria-expanded={domainsOpen}
              className="inline-flex items-center gap-1 py-2 transition-colors hover:text-blue-800">
              <span>Domains</span>
              <ChevronDown className="size-4" />
            </button>

            {domainsOpen && (
              <div className="absolute top-full left-0 z-50 w-64 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                {CATEGORY_META_LIST.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/category/${cat.slug}`}
                    onClick={() => setDomainsOpen(false)}
                    className="block rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-800">
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/projects-in" className="transition-colors hover:text-blue-800">
            Tamil Nadu Cities
          </Link>
          <Link href="/internships" className="transition-colors hover:text-blue-800">
            Internships
          </Link>
          <Link href="/verify" className="transition-colors hover:text-blue-800">
            Verify Certificate
          </Link>
          <a
            href="https://velloremedia.in"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 transition-colors hover:text-blue-800">
            Main Agency ↗
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/projects#request-abstract"
            className="hidden rounded-full bg-blue-800 px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-950 sm:inline-flex sm:text-sm">
            Get Abstract · ₹2,999+
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex size-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 lg:hidden">
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-[1290px] rounded-3xl border border-slate-200 bg-white p-4 shadow-xl lg:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-800 hover:bg-blue-50 hover:text-blue-800">
              Home
            </Link>
            <Link
              href="/projects"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-800 hover:bg-blue-50 hover:text-blue-800">
              All Projects
            </Link>
            <div className="px-3.5 py-1 text-[11px] font-semibold text-slate-400 uppercase">Domains</div>
            {CATEGORY_META_LIST.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-5 py-2 text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-800">
                {cat.name}
              </Link>
            ))}
            <Link
              href="/projects-in/vellore"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-800 hover:bg-blue-50 hover:text-blue-800">
              Tamil Nadu Cities
            </Link>
            <Link
              href="/verify"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-800 hover:bg-blue-50 hover:text-blue-800">
              Verify Certificate
            </Link>
            <Link
              href="/projects#request-abstract"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-full bg-blue-800 px-4 py-2.5 text-center text-sm font-semibold text-white">
              Get Abstract · Starting ₹2,999
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;

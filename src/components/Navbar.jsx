'use client';

import { CATEGORY_META_LIST } from '@/data/projects-catalog';
import { ChevronDown, Menu, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const PROJECT_LINKS = [
  { label: 'All Projects (24+)', href: '/projects', sub: 'Browse full catalog & filter by stack' },
  { label: 'Trending Projects 2026', href: '/trending-projects', sub: 'GenAI, RAG, Robotics & top picks' },
  { label: 'IEEE Projects (ECE / EEE / CSE)', href: '/ieee-projects', sub: '2025–26 IEEE base paper implementations' },
  { label: 'Final Year Project Ideas', href: '/project-ideas', sub: 'Curated ideas across all 9 domains' },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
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
        className={`mx-auto flex w-full max-w-[1290px] items-center justify-between gap-4 rounded-full border border-slate-200/80 px-4 py-2 backdrop-blur-[25px] transition-all duration-300 xl:px-6 ${
          isScrolled ? 'bg-white/95 shadow-md' : 'bg-white/90 shadow-xs'
        }`}>
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="VelloreMedia Projects Home">
          <Image
            src="/images/velloremedia-logo.png"
            alt="VelloreMedia Projects & Internships"
            width={175}
            height={42}
            priority
            className="h-9 w-auto object-contain"
          />
          <span className="hidden rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-800 sm:inline-block">
            Projects
          </span>
        </Link>

        <nav
          className="hidden items-center gap-5 text-sm font-medium whitespace-nowrap text-slate-700 lg:flex xl:gap-6"
          aria-label="Main navigation">
          <Link href="/" className="transition-colors hover:text-blue-800">
            Home
          </Link>

          {/* Projects & IEEE Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('projects')}
            onMouseLeave={() => setOpenMenu(null)}>
            <button
              type="button"
              onClick={() => setOpenMenu((prev) => (prev === 'projects' ? null : 'projects'))}
              aria-expanded={openMenu === 'projects'}
              className="inline-flex items-center gap-1 py-2 transition-colors hover:text-blue-800">
              <span>Projects</span>
              <ChevronDown className="size-4" />
            </button>

            {openMenu === 'projects' && (
              <div className="absolute top-full left-0 z-50 w-72 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                {PROJECT_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenMenu(null)}
                    className="block rounded-xl px-3.5 py-2.5 hover:bg-blue-50">
                    <span className="block text-xs font-semibold text-slate-900">{item.label}</span>
                    <span className="mt-0.5 block text-[11px] font-normal text-slate-500">{item.sub}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* 8 Technical Domains Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('domains')}
            onMouseLeave={() => setOpenMenu(null)}>
            <button
              type="button"
              onClick={() => setOpenMenu((prev) => (prev === 'domains' ? null : 'domains'))}
              aria-expanded={openMenu === 'domains'}
              className="inline-flex items-center gap-1 py-2 transition-colors hover:text-blue-800">
              <span>Domains</span>
              <ChevronDown className="size-4" />
            </button>

            {openMenu === 'domains' && (
              <div className="absolute top-full left-0 z-50 grid w-[460px] grid-cols-2 gap-1 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-xl">
                {CATEGORY_META_LIST.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/category/${cat.slug}`}
                    onClick={() => setOpenMenu(null)}
                    className="block rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-800">
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/projects-in" className="transition-colors hover:text-blue-800">
            Tamil Nadu Hub
          </Link>
          <Link href="/internships" className="transition-colors hover:text-blue-800">
            Internships
          </Link>
          <Link href="/verify" className="transition-colors hover:text-blue-800">
            Verify Certificate
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href="https://velloremedia.in"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden text-xs font-medium whitespace-nowrap text-slate-500 transition-colors hover:text-blue-800 xl:inline-block">
            velloremedia.in ↗
          </a>
          <Link
            href="/projects#request-abstract"
            className="hidden rounded-full bg-blue-800 px-5 py-2 text-xs font-semibold whitespace-nowrap text-white shadow-xs transition hover:bg-blue-950 sm:inline-flex sm:text-sm">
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
        <div className="mx-auto mt-2 max-h-[80vh] max-w-[1290px] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-4 shadow-xl lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-800 hover:bg-blue-50 hover:text-blue-800">
              Home
            </Link>
            {PROJECT_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-800 hover:bg-blue-50 hover:text-blue-800">
                {item.label}
              </Link>
            ))}

            <div className="px-3.5 pt-2 pb-1 text-[11px] font-semibold text-slate-400 uppercase">Domains</div>
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {CATEGORY_META_LIST.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-800">
                  {cat.name}
                </Link>
              ))}
            </div>

            <div className="mt-1 border-t border-slate-100 pt-2">
              <Link
                href="/projects-in"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-3.5 py-2 text-sm font-medium text-slate-800 hover:bg-blue-50 hover:text-blue-800">
                Tamil Nadu Hub (21 Cities)
              </Link>
              <Link
                href="/internships"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-3.5 py-2 text-sm font-medium text-slate-800 hover:bg-blue-50 hover:text-blue-800">
                Internships &amp; Certificates
              </Link>
              <Link
                href="/verify"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-3.5 py-2 text-sm font-medium text-slate-800 hover:bg-blue-50 hover:text-blue-800">
                Verify Certificate
              </Link>
              <a
                href="https://velloremedia.in"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl px-3.5 py-2 text-sm font-medium text-slate-500 hover:bg-blue-50 hover:text-blue-800">
                Main Agency (velloremedia.in) ↗
              </a>
            </div>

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

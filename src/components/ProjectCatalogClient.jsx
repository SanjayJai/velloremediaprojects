'use client';

import DomainIcon from '@/components/DomainIcon';
import { PROJECT_CATEGORIES } from '@/data/projects-catalog';
import { ArrowRight, FileText, GraduationCap, Search } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const ProjectCatalogClient = ({ initialProjects = [], initialCategory = 'All', initialQuery = '', maxAllItems = 0 }) => {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [search, setSearch] = useState(initialQuery);

  const filtered = initialProjects.filter((project) => {
    const catOk = selectedCategory === 'All' || project.category === selectedCategory;
    const q = search.trim().toLowerCase();
    const searchOk =
      !q ||
      project.title.toLowerCase().includes(q) ||
      project.shortSummary.toLowerCase().includes(q) ||
      (project.techStack || []).join(' ').toLowerCase().includes(q) ||
      (project.degreeSuitability || '').toLowerCase().includes(q);
    return catOk && searchOk;
  });

  const visibleProjects =
    selectedCategory === 'All' && !search.trim() && maxAllItems > 0 ? filtered.slice(0, maxAllItems) : filtered;

  return (
    <div className="space-y-6">
      {/* Filter & Search Toolbar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2">
          {['All', ...PROJECT_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-blue-800 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-800'
              }`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Filter projects"
            placeholder="Search AI, Robotics, Java, Next.js..."
            className="h-10 w-full rounded-full border border-slate-200 bg-slate-50 pr-4 pl-9 text-sm outline-none focus:border-blue-700"
          />
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-base font-bold text-slate-900">No matching projects found</p>
          <p className="mt-1 text-sm text-slate-600">
            Try clearing your search filter or request a custom topic in the enquiry form below.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearch('');
            }}
            className="mt-4 rounded-full bg-blue-800 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-950">
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-700 hover:shadow-md">
              <div className="space-y-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <DomainIcon category={project.category} />
                    <div>
                      <span className="block text-[11px] font-semibold text-blue-800">{project.category}</span>
                      <span className="text-[11px] font-medium text-emerald-700">{project.badge}</span>
                    </div>
                  </div>
                </div>

                <h3 className="text-lg leading-snug font-bold text-slate-900 group-hover:text-blue-800">
                  <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                </h3>
                <p className="line-clamp-2 text-sm text-slate-600">{project.shortSummary}</p>

                <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <GraduationCap className="size-3.5 shrink-0 text-blue-700" />
                  <span>{project.degreeSuitability}</span>
                </p>

                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {(project.techStack || []).slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-500">Individual: </span>
                    <span className="text-base font-bold text-slate-900">{project.individualPrice}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Group: </span>
                    <span className="text-base font-bold text-blue-800">{project.groupPrice}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center justify-center gap-1 rounded-full border border-slate-200 py-2 text-xs font-semibold text-slate-800 transition hover:border-blue-700 hover:text-blue-800">
                    <FileText className="size-3.5" />
                    <span>Overview</span>
                  </Link>
                  <Link
                    href={`/projects/${project.slug}#request-abstract`}
                    className="inline-flex items-center justify-center gap-1 rounded-full bg-blue-800 py-2 text-xs font-semibold text-white transition hover:bg-blue-950">
                    <span>Get Abstract</span>
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectCatalogClient;

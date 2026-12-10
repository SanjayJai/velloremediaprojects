'use client';

import { Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const HeroSearch = () => {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      router.push('/projects');
      return;
    }
    router.push(`/projects?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <form onSubmit={handleSearch} className="flex max-w-xl flex-col gap-2 sm:flex-row" role="search">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search final-year projects by topic or technology"
          placeholder="Search AI, Python, Java, Robotics, Next.js..."
          className="h-12 w-full rounded-full border border-slate-300 bg-white pr-4 pl-10 text-sm text-slate-900 shadow-2xs outline-none focus:border-blue-700"
        />
      </div>
      <button
        type="submit"
        className="h-12 rounded-full bg-blue-800 px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-950">
        Find Projects
      </button>
    </form>
  );
};

export default HeroSearch;

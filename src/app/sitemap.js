import { CATEGORY_META_LIST, DEFAULT_PROJECTS_CATALOG } from '@/data/projects-catalog';
import { DEPARTMENTS_LIST, TECHNOLOGIES_LIST } from '@/data/taxonomies';
import { TN_COLLEGE_HUBS } from '@/data/tn-college-hubs';

const BASE = 'https://projects.velloremedia.in';

export default function sitemap() {
  const now = new Date();
  const cityCategoryEntries = [];

  for (const hub of TN_COLLEGE_HUBS) {
    for (const cat of CATEGORY_META_LIST) {
      cityCategoryEntries.push({
        url: `${BASE}/projects-in/${hub.slug}/${cat.slug}`,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 0.8,
      });
    }
  }

  return [
    { url: `${BASE}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE}/projects`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/verify`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    ...CATEGORY_META_LIST.map((cat) => ({
      url: `${BASE}/category/${cat.slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    })),
    ...DEPARTMENTS_LIST.map((dept) => ({
      url: `${BASE}/degree/${dept.slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    })),
    ...TECHNOLOGIES_LIST.map((tech) => ({
      url: `${BASE}/technology/${tech.slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    })),
    ...DEFAULT_PROJECTS_CATALOG.map((p) => ({
      url: `${BASE}/projects/${p.slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    })),
    ...TN_COLLEGE_HUBS.map((h) => ({
      url: `${BASE}/projects-in/${h.slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    })),
    ...cityCategoryEntries,
  ];
}

import { CATEGORY_META_LIST, DEFAULT_PROJECTS_CATALOG } from '@/data/projects-catalog';
import { DEPARTMENTS_LIST, TECHNOLOGIES_LIST } from '@/data/taxonomies';
import { TN_COLLEGE_HUBS } from '@/data/tn-college-hubs';

const BASE = 'https://projects.velloremedia.in';

const CATEGORY_IMAGE_MAP = {
  'AI & Machine Learning': `${BASE}/velloremedia/services/custom-software-development-velloremedia.png`,
  'Robotics & IoT': `${BASE}/velloremedia/services/mobile-web-engineering-tamil-nadu.jpg`,
  'Java & Spring Boot': `${BASE}/velloremedia/services/website-development-velloremedia-tamil-nadu.jpg`,
  'Web Development': `${BASE}/velloremedia/home/velloremedia-website-development-ecommerce-vellore.webp`,
  'Mobile Apps': `${BASE}/velloremedia/services/mobile-app-development-velloremedia.webp`,
  'Data Science & Analytics': `${BASE}/velloremedia/home/velloremedia-local-seo-growth-analytics-tamil-nadu.webp`,
  'Cybersecurity & Blockchain': `${BASE}/velloremedia/services/discovery-local-strategy-tamil-nadu.jpg`,
  'Cloud Computing & DevOps': `${BASE}/velloremedia/services/business-growth-consulting-velloremedia.webp`,
  'PHP & Laravel': `${BASE}/velloremedia/services/ecommerce-website-presentation-velloremedia.gif`,
};

export default function sitemap() {
  const now = new Date();
  const cityCategoryEntries = [];

  for (const hub of TN_COLLEGE_HUBS) {
    for (const cat of CATEGORY_META_LIST) {
      cityCategoryEntries.push({
        url: `${BASE}/projects-in/${hub.slug}/${cat.slug}`,
        lastModified: now,
        changeFrequency: 'daily',
        priority: hub.slug === 'vellore' || hub.slug === 'chennai' ? 0.9 : 0.85,
      });
    }
  }

  return [
    {
      url: `${BASE}/`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
      images: [`${BASE}/images/hero-agency.jpg`],
    },
    {
      url: `${BASE}/projects`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.95,
      images: Object.values(CATEGORY_IMAGE_MAP),
    },
    {
      url: `${BASE}/trending-projects`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${BASE}/project-ideas`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${BASE}/projects-in`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${BASE}/internships`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${BASE}/ieee-projects`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${BASE}/verify`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.7,
    },
    ...CATEGORY_META_LIST.map((cat) => ({
      url: `${BASE}/category/${cat.slug}`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
      ...(CATEGORY_IMAGE_MAP[cat.name] ? { images: [CATEGORY_IMAGE_MAP[cat.name]] } : {}),
    })),
    ...DEPARTMENTS_LIST.map((dept) => ({
      url: `${BASE}/degree/${dept.slug}`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.85,
    })),
    ...TECHNOLOGIES_LIST.map((tech) => ({
      url: `${BASE}/technology/${tech.slug}`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.85,
    })),
    ...DEFAULT_PROJECTS_CATALOG.map((p) => ({
      url: `${BASE}/projects/${p.slug}`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.85,
      ...(CATEGORY_IMAGE_MAP[p.category] ? { images: [CATEGORY_IMAGE_MAP[p.category]] } : {}),
    })),
    ...TN_COLLEGE_HUBS.map((h) => ({
      url: `${BASE}/projects-in/${h.slug}`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: h.slug === 'vellore' || h.slug === 'chennai' ? 0.95 : 0.9,
    })),
    ...cityCategoryEntries,
  ];
}

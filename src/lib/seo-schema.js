const SITE_URL = 'https://projects.velloremedia.in';

export function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

export function buildFaqSchema(faqs) {
  if (!Array.isArray(faqs) || faqs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildServiceSchema({ name, description, url, areaServed = 'Tamil Nadu' }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: url.startsWith('http') ? url : `${SITE_URL}${url}`,
    serviceType: 'Final Year College Projects & Technical Internship Guidance',
    areaServed: {
      '@type': 'AdministrativeArea',
      name: areaServed,
    },
    provider: {
      '@type': 'EducationalOrganization',
      name: 'VelloreMedia Projects & Internships',
      url: SITE_URL,
    },
  };
}

export function buildProjectSchema(project) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.shortSummary || project.abstract,
    url: `${SITE_URL}/projects/${project.slug}`,
    learningResourceType: 'Final Year College Project & Internship',
    educationalLevel: project.degreeSuitability || 'BE / BTech / MCA / BCA / BSc',
    keywords: [project.category, ...(project.techStack || [])].join(', '),
    author: {
      '@type': 'EducationalOrganization',
      name: 'VelloreMedia Projects & Internships',
      url: SITE_URL,
    },
  };
}

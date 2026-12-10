# VelloreMedia Projects & Internships — High-Level SEO Playbook (`projects.velloremedia.in`)

This guide covers the technical, on-page, and off-page SEO actions to rank **`projects.velloremedia.in`** (and **`velloremedia.in`**) on Google across Vellore, Chennai, Coimbatore, Madurai, Trichy, Salem, and all Tamil Nadu college hubs.

---

## 1. Technical SEO Foundation
- [ ] **Per-Page Canonical URLs (`alternates.canonical`)**: Set self-referencing canonical URLs on `/`, `/projects`, `/projects/[slug]`, `/category/[categorySlug]`, `/projects-in/[citySlug]`, and `/projects-in/[citySlug]/[categorySlug]`.
- [ ] **Open Graph & Twitter Cards**: Include `og:title`, `og:description`, `og:url`, and a `1200×630` share banner (`velloremedia-share-og.jpg`) on every page.
- [ ] **Schema.org JSON-LD Structured Data**:
  - `EducationalOrganization` / `Organization` on the root layout
  - `BreadcrumbList` on all Category, District, District×Category, and Project Detail pages
  - `FAQPage` on every page with an FAQ Accordion
  - `Course` / `Product` (`₹2,999` Individual / `₹5,999` Group offer schema) on `/projects/[slug]`
- [ ] **Google Search Favicon Compliance**: Include `48×48`, `96×96`, and `192×192` square PNG icons + `/favicon.ico` + `/manifest.webmanifest`.
- [ ] **XML Sitemap & Robots**: Submit `https://projects.velloremedia.in/sitemap.xml` in Google Search Console and verify `robots.txt` allows crawling.
- [ ] **Google Search Console & Tag Manager**: Add `<meta name="google-site-verification" ... />` and `GTM-WW4TGGK8` in `src/app/layout.tsx`.

---

## 2. High-Intent Keyword & URL Architecture
Target exact transactional keywords college students search:

| Page Type | URL Pattern | Primary Keyword Target |
| --- | --- | --- |
| Home | `/` | `College Internship Projects in Tamil Nadu` |
| Category Overview | `/category/[categorySlug]` | `{Category} Final Year Internship Projects` |
| District Hub | `/projects-in/[citySlug]` | `Internship Project in {City}` (e.g., Chennai, Vellore) |
| District × Category | `/projects-in/[citySlug]/[categorySlug]` | `{Category} Internship Project in {City}` |
| Project Detail | `/projects/[slug]` | `{Project Title} Abstract, Source Code & Internship` |
| Certificate Verify | `/verify` | `VelloreMedia Internship Certificate Verification` |

---

## 3. On-Page & Google Spam Policy Safety
- **Unique Value per Page**: Keep real project abstracts, problem statements, proposed systems, tech stacks, degree eligibility (`BE / BTech / MCA / BCA / BSc`), and city-specific college corridor details (`Katpadi`, `OMR`, `Peelamedu`, etc.).
- **Avoid Thin / Doorway Content**: Never publish blank pages or invent fake student names, fake star ratings, or fabricated placement claims.
- **Strong Internal Linking**: Link Home → Categories & Districts → District×Category → Individual Project Detail → Request Abstract Form.
- **Core Web Vitals**: Keep images optimized (`next/image`), zero layout shift (CLS), and minimal client JS on static SEO landing pages.

---

## 4. Launch & Off-Page SEO Actions (After Vercel Deployment)
1. **Verify Domain in Google Search Console**: Add `projects.velloremedia.in` as a URL-prefix or Domain property (`velloremedia.in` DNS TXT covers all subdomains automatically).
2. **Submit Sitemaps**: Submit `https://projects.velloremedia.in/sitemap.xml` in Search Console.
3. **Request Priority Indexing**: Use **URL Inspection → Request Indexing** for:
   - `/`
   - `/projects`
   - `/projects-in/vellore` and `/projects-in/chennai`
   - `/category/ai-machine-learning` and `/category/robotics-iot`
4. **Cross-Link from Main Site (`velloremedia.in`)**: Add a navigation/footer link from `velloremedia.in` to `https://projects.velloremedia.in` to pass domain authority immediately.
5. **Social & Local Signals**:
   - Link `projects.velloremedia.in` in `@velloremedia.in` Instagram bio & Reels captions.
   - Add `projects.velloremedia.in` on your Google Business Profile (Vellore).
6. **Monthly Content Growth**: Add 2–3 new trending project abstracts per month via `/vm-admin → Project Catalog Manager` and publish student demo walkthroughs on Instagram Reels / YouTube Shorts linking back to the project URL.

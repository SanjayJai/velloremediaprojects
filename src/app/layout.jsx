import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { Analytics } from '@vercel/analytics/next';
import { Inter_Tight } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
});

export const metadata = {
  metadataBase: new URL('https://projects.velloremedia.in'),
  title:
    'College Projects in Vellore & Tamil Nadu — Final Year & Internship Project Ideas (AI, Robotics, Java, Web)',
  description:
    'College projects in Vellore & Tamil Nadu with trending final year project ideas and internship project ideas across Robotics & IoT, AI & ML, Java, Web & Mobile Apps starting ₹2,999. Includes Offer Letter & Completion Certificate.',
  keywords: [
    'College Projects in Vellore',
    'IEEE Projects in Vellore',
    'ECE Final Year IEEE Projects',
    'EEE Final Year Projects Tamil Nadu',
    'Final Year Project Ideas',
    'Internship Project Ideas',
    'College Projects in Tamil Nadu',
    'Robotics IoT Final Year Projects',
    'AI Machine Learning Internship Projects Tamil Nadu',
    'Java Spring Boot Final Year Projects',
  ],
  openGraph: {
    type: 'website',
    siteName: 'VelloreMedia Projects',
    images: [{ url: '/velloremedia/shared/velloremedia-share-og.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/velloremedia/shared/velloremedia-share-og.jpg'],
  },
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  verification: {
    google: 'bS0h5aHsaJPfaI2EzCqXazkZjue5A5zzy91zouIe-4U',
  },
};

export default function RootLayout({ children }) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization',
        name: 'VelloreMedia Projects & Internships',
        url: 'https://projects.velloremedia.in',
        logo: 'https://projects.velloremedia.in/images/velloremedia-logo.png',
        email: 'velloremedia.official@gmail.com',
        sameAs: [
          'https://velloremedia.in',
          'https://tools.velloremedia.in',
          'https://www.instagram.com/velloremedia.in/',
        ],
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Vellore',
          addressRegion: 'Tamil Nadu',
          addressCountry: 'IN',
        },
        parentOrganization: {
          '@type': 'Organization',
          name: 'Vellore Media Digital Solutions',
          url: 'https://velloremedia.in',
        },
      },
      {
        '@type': 'WebSite',
        name: 'VelloreMedia Projects & Internships',
        url: 'https://projects.velloremedia.in',
        potentialAction: {
          '@type': 'SearchAction',
          target: 'https://projects.velloremedia.in/projects?q={search_term_string}',
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };

  return (
    <html lang="en" className={interTight.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-[#f4f5f8] pt-24 text-slate-900 antialiased" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-TCJKTW26"
          strategy="beforeInteractive"
        />
        <Script id="velloremedia-projects-gtm-init" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());`}
        </Script>
        <Navbar />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}

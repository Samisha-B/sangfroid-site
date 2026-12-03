import type { Metadata } from 'next';

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const SITE = {
  name: 'Sangfroid',
  tagline: 'You Grow. We Handle.',
  url: rawUrl.replace(/\/$/, ''),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
  description:
    'Sangfroid is a creative-technology studio helping businesses build a stronger digital presence through thoughtful brand identity, purposeful websites and practical technology.',
};

export const hasEmail = !!SITE.email && !SITE.email.includes('example.com');

export const NAV = [
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export type Faq = { q: string; a: string };

export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE.name, type: 'website', locale: 'en' },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export const faqSchema = (faqs: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const breadcrumb = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: SITE.url + it.path })),
});

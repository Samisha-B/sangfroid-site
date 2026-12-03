import type { MetadataRoute } from 'next';
import { PROJECTS, SERVICES, SITE } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    '/services',
    ...SERVICES.filter((s) => s.live).map((s) => '/services/' + s.slug),
    '/work',
    ...PROJECTS.map((p) => '/work/' + p.slug),
    '/about',
    '/contact',
    '/privacy',
  ];
  return paths.map((p) => ({ url: SITE.url + p, lastModified: new Date(), changeFrequency: 'monthly', priority: p === '' ? 1 : 0.7 }));
}

import { MetadataRoute } from 'next';
import { demoPosts } from '@/lib/demo-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.corplawupdates.in';
  const staticRoutes = [
    '',
    '/mca-updates',
    '/articles',
    '/company-formation',
    '/compliance-calendar',
    '/about',
    '/disclaimer',
    '/privacy-policy',
    '/contact'
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date().toISOString()
  }));

  const articleRoutes = demoPosts.map((post) => ({
    url: `${base}/articles/${post.slug}`,
    lastModified: post.updatedAt ?? post.createdAt
  }));

  return [...staticRoutes, ...articleRoutes];
}


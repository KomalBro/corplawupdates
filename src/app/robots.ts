import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const base = 'https://www.corplawupdates.in';
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/'
      },
      {
        userAgent: 'BadBot',
        disallow: '/'
      }
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base
  };
}


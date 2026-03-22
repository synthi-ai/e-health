import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://sanus.synthi-ai.com';

  const staticRoutes = [
    '',
    '/about',
    '/blockchain',
    '/contact',
    '/data',
    '/ehr-national',
    '/platform',
    '/resources',
    '/solutions',
    '/who-we-serve',
  ];

  const solutionSlugs = ['care', 'diagnostic', 'public-health', 'citizen'];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : 0.8,
  }));

  const solutionEntries: MetadataRoute.Sitemap = solutionSlugs.map((slug) => ({
    url: `${baseUrl}/solutions/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticEntries, ...solutionEntries];
}

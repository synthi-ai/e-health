import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://sanus.synthi-ai.com'
  const pages = [
    '', '/platform', '/ledger', '/intel', '/solutions', '/actors',
    '/vericare', '/vitalis', '/data', '/research', '/resources', '/about', '/contact',
  ]
  return pages.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : 0.8,
  }))
}

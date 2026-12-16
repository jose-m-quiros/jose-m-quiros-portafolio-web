import { es } from '@/content/es';
import { siteConfig } from '@/lib/metadata';
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, changeFrequency: 'monthly', priority: 1 },
    ...es.cases.map((item) => ({
      url: `${siteConfig.url}/proyectos/${item.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}

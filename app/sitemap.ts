import type { MetadataRoute } from 'next';
import { LAST_UPDATED_ISO, absoluteUrl } from '@/lib/seo';
import { UNUL_DOC_PAGES } from '@/lib/unul-docs-data';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(LAST_UPDATED_ISO);

  const docsEntries: MetadataRoute.Sitemap = UNUL_DOC_PAGES.map((page) => ({
    url: absoluteUrl(`/docs/${page.slug}`),
    lastModified,
    changeFrequency: 'weekly',
    priority: page.slug === 'pendahuluan' ? 0.95 : 0.85,
  }));

  return [
    {
      url: absoluteUrl('/'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    ...docsEntries,
    {
      url: absoluteUrl('/playground'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: absoluteUrl('/studio'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];
}

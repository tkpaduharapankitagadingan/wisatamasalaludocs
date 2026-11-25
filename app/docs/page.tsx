import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { PortalShell } from '@/components/PortalShell';
import { OG_IMAGE_PATH, SITE_NAME, buildDocArticleJsonLd } from '@/lib/seo';
import { UNUL_DOC_PAGES } from '@/lib/unul-docs-data';

const introPage = UNUL_DOC_PAGES[0];

export const metadata: Metadata = {
  title: `${introPage.title} — Dokumentasi UNUL`,
  description: introPage.description,
  keywords: [...introPage.keywords, 'UNUL', 'Enki Engine', introPage.group],
  alternates: {
    canonical: '/docs/pendahuluan',
  },
  openGraph: {
    type: 'article',
    locale: 'id_ID',
    siteName: SITE_NAME,
    url: '/docs/pendahuluan',
    title: `${introPage.title} — Dokumentasi UNUL`,
    description: introPage.description,
    section: introPage.group,
    tags: introPage.keywords,
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: `${introPage.title} — Dokumentasi UNUL`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${introPage.title} — Dokumentasi UNUL`,
    description: introPage.description,
    images: [OG_IMAGE_PATH],
  },
};

export default function DocsIndexPage() {
  return (
    <>
      <JsonLd data={buildDocArticleJsonLd(introPage)} />
      <PortalShell initialPath="/docs/pendahuluan" />
    </>
  );
}

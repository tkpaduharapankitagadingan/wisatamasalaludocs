import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { PortalShell } from '@/components/PortalShell';
import { OG_IMAGE_PATH, SITE_NAME, buildDocArticleJsonLd } from '@/lib/seo';
import { getDocBySlug, UNUL_DOC_PAGES } from '@/lib/unul-docs-data';

export function generateStaticParams() {
  return UNUL_DOC_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getDocBySlug(slug);
  if (!page) {
    return {
      title: 'Halaman Tidak Ditemukan — Dokumentasi UNUL',
      robots: { index: false, follow: true },
    };
  }

  const pageTitle = `${page.title} — Dokumentasi UNUL`;
  const canonicalPath = `/docs/${page.slug}`;

  return {
    title: pageTitle,
    description: page.description,
    keywords: [...page.keywords, 'UNUL', 'Enki Engine', page.group],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: 'article',
      locale: 'id_ID',
      siteName: SITE_NAME,
      url: canonicalPath,
      title: pageTitle,
      description: page.description,
      section: page.group,
      tags: page.keywords,
      images: [
        {
          url: OG_IMAGE_PATH,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: page.description,
      images: [OG_IMAGE_PATH],
    },
  };
}

export default async function DocSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getDocBySlug(slug);
  if (!page) {
    notFound();
  }
  return (
    <>
      <JsonLd data={buildDocArticleJsonLd(page)} />
      <PortalShell initialPath={`/docs/${page.slug}`} />
    </>
  );
}

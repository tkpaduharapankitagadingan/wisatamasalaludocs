import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { PortalShell } from '@/components/PortalShell';
import { OG_IMAGE_PATH, SITE_NAME, buildWebAppJsonLd } from '@/lib/seo';

const STUDIO_TITLE = 'Studio Aset & Rasio Aspek — Dokumentasi UNUL';
const STUDIO_DESCRIPTION =
  'Buat ilustrasi dokumentasi UNUL dengan kontrol 8 rasio aspek (1:1 hingga 21:9) via Gemini Nano Banana 2.1 atau ekspor banner vektor SVG lokal secara instan.';

export const metadata: Metadata = {
  title: STUDIO_TITLE,
  description: STUDIO_DESCRIPTION,
  keywords: [
    'Studio Aset UNUL',
    'Banner SVG UNUL',
    'Generator Ilustrasi AI',
    'Dokumentasi UNUL',
    'Enki Engine',
  ],
  alternates: {
    canonical: '/studio',
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: SITE_NAME,
    url: '/studio',
    title: STUDIO_TITLE,
    description: STUDIO_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: STUDIO_TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: STUDIO_TITLE,
    description: STUDIO_DESCRIPTION,
    images: [OG_IMAGE_PATH],
  },
};

export default function StudioPage() {
  return (
    <>
      <JsonLd
        data={buildWebAppJsonLd({
          name: 'Studio Aset Visual — Dokumentasi UNUL',
          description: STUDIO_DESCRIPTION,
          path: '/studio',
          category: 'DesignApplication',
        })}
      />
      <PortalShell initialPath="/studio" />
    </>
  );
}

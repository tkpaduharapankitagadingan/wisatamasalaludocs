import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { PortalShell } from '@/components/PortalShell';
import { OG_IMAGE_PATH, SITE_NAME, buildWebAppJsonLd } from '@/lib/seo';

const PLAYGROUND_TITLE = 'Kiamat Lab & Sandbox Interaktif UNUL — Dokumentasi UNUL';
const PLAYGROUND_DESCRIPTION =
  'Uji kode valid dan kasus uji Kiamat Presisi pada bahasa UNUL secara interaktif di browser untuk melihat pesan KIAMAT SINTAKSIS, PANDUAN CERDAS, dan log unul.diary.';

export const metadata: Metadata = {
  title: PLAYGROUND_TITLE,
  description: PLAYGROUND_DESCRIPTION,
  keywords: [
    'UNUL Playground',
    'Kiamat Lab',
    'KIAMAT SINTAKSIS',
    'PANDUAN CERDAS',
    'unul.diary',
    'Sandbox UNUL',
    'Enki Engine',
  ],
  alternates: {
    canonical: '/playground',
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: SITE_NAME,
    url: '/playground',
    title: PLAYGROUND_TITLE,
    description: PLAYGROUND_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: PLAYGROUND_TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PLAYGROUND_TITLE,
    description: PLAYGROUND_DESCRIPTION,
    images: [OG_IMAGE_PATH],
  },
};

export default function PlaygroundPage() {
  return (
    <>
      <JsonLd
        data={buildWebAppJsonLd({
          name: 'Kiamat Lab — Sandbox Interaktif UNUL',
          description: PLAYGROUND_DESCRIPTION,
          path: '/playground',
        })}
      />
      <PortalShell initialPath="/playground" />
    </>
  );
}

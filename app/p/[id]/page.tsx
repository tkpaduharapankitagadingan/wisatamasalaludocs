import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';

export const metadata: Metadata = {
  title: 'Potongan Kode Kiamat Lab — Dokumentasi UNUL',
  description:
    'Buka dan jalankan potongan kode bahasa pemrograman UNUL yang dibagikan via Cloudflare KV Shortlink di Kiamat Lab.',
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: '/playground',
  },
};

export function generateStaticParams() {
  return [{ id: 'demo' }];
}

export default async function SharedPlaygroundPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <PortalShell initialPath={`/p/${encodeURIComponent(id)}`} />;
}

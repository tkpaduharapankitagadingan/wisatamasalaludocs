'use client';

import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { getClientBasePath, parsePortalRoute, withBasePath } from '@/lib/deploy-config';
import { DEFAULT_DESCRIPTION, DEFAULT_SITE_URL, SITE_NAME } from '@/lib/seo';
import { getDocBySlug, UNUL_DOC_PAGES } from '@/lib/unul-docs-data';
import { usePortalRoutePath } from './ThemeProvider';
import { TopNavbar } from './TopNavbar';
import { SiteFooter } from './SiteFooter';
import { LandingShowcase } from './LandingShowcase';
import { DocsShell } from './DocsShell';
import { PlaygroundView } from './PlaygroundView';
import { AssetStudioClient } from './AssetStudioClient';

interface PortalShellProps {
  initialPath: string;
}

export function PortalShell({ initialPath }: PortalShellProps) {
  const activePath = usePortalRoutePath(initialPath);
  const route = parsePortalRoute(activePath);
  const activeDoc =
    route.view === 'docs' ? getDocBySlug(route.slug) ?? UNUL_DOC_PAGES[0] : null;

  useEffect(() => {
    let nextTitle = SITE_NAME;
    let nextDescription = DEFAULT_DESCRIPTION;
    let canonicalLogicalPath = '/';

    if (route.view === 'landing') {
      nextTitle = SITE_NAME;
      nextDescription = DEFAULT_DESCRIPTION;
      canonicalLogicalPath = '/';
    } else if (route.view === 'playground') {
      nextTitle = 'Kiamat Lab & Sandbox — Dokumentasi UNUL';
      nextDescription =
        'Uji kode valid dan kasus uji Kiamat Presisi pada bahasa UNUL secara interaktif di browser untuk melihat pesan KIAMAT SINTAKSIS, PANDUAN CERDAS, dan log unul.diary.';
      canonicalLogicalPath = '/playground';
    } else if (route.view === 'studio') {
      nextTitle = 'Studio Aset & Rasio Aspek — Dokumentasi UNUL';
      nextDescription =
        'Buat ilustrasi dokumentasi UNUL dengan kontrol 8 rasio aspek (1:1 hingga 21:9) via Gemini Nano Banana 2.1 atau ekspor banner vektor SVG lokal secara instan.';
      canonicalLogicalPath = '/studio';
    } else if (activeDoc) {
      nextTitle = `${activeDoc.title} — Dokumentasi UNUL`;
      nextDescription = activeDoc.description;
      canonicalLogicalPath = `/docs/${activeDoc.slug}`;
    }

    document.title = nextTitle;

    let metaDesc = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = nextDescription;

    const baseSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '');
    const canonicalPath = withBasePath(canonicalLogicalPath, getClientBasePath());
    const canonicalHref =
      canonicalPath === '/' ? baseSiteUrl : `${baseSiteUrl}${canonicalPath}`;

    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalHref;
  }, [route.view, activeDoc]);

  const viewKey =
    route.view === 'docs' && activeDoc ? `docs-${activeDoc.slug}` : route.view;

  return (
    <div className="flex min-h-screen flex-col">
      <TopNavbar currentPath={activePath} />
      <motion.div
        key={viewKey}
        initial={{ opacity: 0.94 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        className="flex-1"
      >
        {route.view === 'landing' && <LandingShowcase />}
        {route.view === 'docs' && activeDoc && <DocsShell page={activeDoc} />}
        {route.view === 'playground' && <PlaygroundView shareId={route.shareId} />}
        {route.view === 'studio' && (
          <main>
            <AssetStudioClient />
          </main>
        )}
      </motion.div>
      <SiteFooter />
    </div>
  );
}

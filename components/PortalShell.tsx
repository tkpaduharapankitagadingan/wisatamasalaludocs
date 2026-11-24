'use client';

import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { parsePortalRoute } from '@/lib/deploy-config';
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
    if (route.view === 'landing') {
      document.title = 'UNUL — Dokumentasi Bahasa & Enki Engine';
    } else if (route.view === 'playground') {
      document.title = 'Kiamat Lab & Sandbox — Dokumentasi UNUL';
    } else if (route.view === 'studio') {
      document.title = 'Studio Aset & Rasio Aspek — Dokumentasi UNUL';
    } else if (activeDoc) {
      document.title = `${activeDoc.title} — Dokumentasi UNUL`;
    }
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

'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useDocsApp } from './ThemeProvider';
import { NavLink } from './NavLink';

const NAV_ITEMS = [
  { label: 'Dokumentasi', href: '/docs/pendahuluan', matchPrefix: '/docs' },
  { label: 'Fungsi Bawaan', href: '/docs/referensi-bawaan', matchExact: '/docs/referensi-bawaan' },
  { label: 'Kiamat Lab', href: '/playground', matchPrefix: '/playground', extraPrefixes: ['/p/'] },
  { label: 'Studio Aset', href: '/studio', matchPrefix: '/studio' },
  { label: 'Deploy', href: '/docs/deploy-mintlify', matchExact: '/docs/deploy-mintlify' },
];

interface TopNavbarProps {
  currentPath: string;
}

export function TopNavbar({ currentPath }: TopNavbarProps) {
  const { openAssistant } = useDocsApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isLanding = currentPath === '/';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single clean wordmark */}
        <NavLink
          href="/"
          className="font-display text-lg font-bold tracking-tight text-slate-950 transition-colors hover:text-emerald-700 whitespace-nowrap shrink-0 dark:text-white dark:hover:text-emerald-400"
        >
          UNUL
        </NavLink>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          {NAV_ITEMS.map((item) => {
            const matchesExtra = item.extraPrefixes?.some((prefix) =>
              currentPath.startsWith(prefix)
            );
            const isActive = item.matchExact
              ? currentPath === item.matchExact
              : matchesExtra
                ? true
                : item.matchPrefix
                  ? currentPath.startsWith(item.matchPrefix) &&
                    currentPath !== '/docs/referensi-bawaan' &&
                    currentPath !== '/docs/deploy-mintlify'
                  : false;

            return (
              <NavLink
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                  isActive
                    ? 'border-emerald-600 text-slate-950 dark:border-emerald-400 dark:text-white'
                    : 'border-transparent hover:text-slate-950 hover:border-slate-300 dark:hover:text-white dark:hover:border-slate-700'
                }`}
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action CTA + mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          {isLanding ? (
            <NavLink
              href="/docs/pendahuluan"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-emerald-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              Baca Dokumentasi
            </NavLink>
          ) : (
            <button
              type="button"
              onClick={() => openAssistant()}
              className="inline-flex h-10 items-center justify-center rounded-lg bg-emerald-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              Tanya AI
            </button>
          )}

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 md:hidden dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="border-t border-slate-200 bg-white px-6 py-4 text-slate-900 md:hidden dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
        >
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-11 items-center rounded-md px-3 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

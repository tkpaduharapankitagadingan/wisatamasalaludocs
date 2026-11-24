import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { SearchModal } from '@/components/SearchModal';
import { UnulAssistantDrawer } from '@/components/UnulAssistantDrawer';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'UNUL — Dokumentasi Bahasa & Enki Engine',
  description:
    'Portal dokumentasi resmi, referensi API, dan sandbox interaktif untuk bahasa pemrograman UNUL (wisatamasalalu/unul) berbasis C Enki Engine, OTIM/SNUL UI, dan database Imah.',
  openGraph: {
    title: 'UNUL — Dokumentasi Bahasa & Enki Engine',
    description:
      'Portal dokumentasi resmi, referensi API, dan sandbox interaktif untuk bahasa pemrograman UNUL (wisatamasalalu/unul) berbasis C Enki Engine, OTIM/SNUL UI, dan database Imah.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UNUL — Dokumentasi Bahasa & Enki Engine',
    description:
      'Portal dokumentasi resmi, referensi API, dan sandbox interaktif untuk bahasa pemrograman UNUL (wisatamasalalu/unul).',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body
        className="min-h-screen bg-white text-slate-900 antialiased selection:bg-emerald-100 selection:text-emerald-950 dark:bg-[#0B0D11] dark:text-slate-100 dark:selection:bg-emerald-900/50 dark:selection:text-emerald-100"
        suppressHydrationWarning
      >
        <ThemeProvider>
          {children}
          <SearchModal />
          <UnulAssistantDrawer />
        </ThemeProvider>
      </body>
    </html>
  );
}

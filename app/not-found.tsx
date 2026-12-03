import type { Metadata } from 'next';
import { NavLink } from '@/components/NavLink';

export const metadata: Metadata = {
  title: '404 Halaman Tidak Ditemukan — Dokumentasi UNUL',
  description: 'Halaman atau dimensi dokumentasi UNUL yang Anda cari tidak ditemukan.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-start justify-center px-6 py-20">
      <p className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
        KIAMAT 404 · ENKI_KOSONG
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
        Halaman Tidak Ditemukan — Dimensi Kosong
      </h1>
      <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">
        Rute dokumentasi yang Anda tuju belum diciptakan atau telah dipindahkan di dalam portal UNUL.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <NavLink
          href="/"
          className="inline-flex h-10 items-center justify-center rounded-lg bg-emerald-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
        >
          Kembali ke Beranda
        </NavLink>
        <NavLink
          href="/docs/pendahuluan"
          className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Baca Dokumentasi
        </NavLink>
        <NavLink
          href="/playground"
          className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Buka Kiamat Lab
        </NavLink>
      </div>
    </main>
  );
}

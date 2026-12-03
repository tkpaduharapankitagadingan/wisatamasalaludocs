# UNUL Docs — Portal Dokumentasi Resmi Bahasa UNUL, Enki Engine, LinuxDNC & DUFS

Portal live produksi: **[https://wisatamasalalu.kaca.blog](https://wisatamasalalu.kaca.blog)**

Portal dokumentasi interaktif, penjelajah API bawaan, **Kiamat Lab** (simulator diagnostik C *Kiamat Presisi*), eksportir paket **Mintlify MDX ZIP**, dan **Studio Aset** untuk bahasa pemrograman **UNUL** (*Unified Native Universal Language* — [`wisatamasalalu/unul`](https://github.com/wisatamasalalu/unul)) serta ekosistem **Trilogi Suci Enki_Studio** (**LinuxDNC**, **DESI UI**, dan sistem berkas **DUFS / QFS / LELA**).

## SEO, OpenGraph & Optimasi AI Search (GEO)

Portal ini telah dioptimasi untuk mesin pencari klasik maupun mesin pencari AI (GEO) pada domain **`https://wisatamasalalu.kaca.blog`**:

- **Sitemap & Crawler**: [`/sitemap.xml`](https://wisatamasalalu.kaca.blog/sitemap.xml) dan [`/robots.txt`](https://wisatamasalalu.kaca.blog/robots.txt)
- **AI Search Corpus (`llms.txt`)**: [`/llms.txt`](https://wisatamasalalu.kaca.blog/llms.txt) dan korpus Markdown lengkap [`/llms-full.txt`](https://wisatamasalalu.kaca.blog/llms-full.txt)
- **Structured Data & Sosial**: JSON-LD (`WebSite`, `Organization`, `SoftwareSourceCode`, `TechArticle`, `BreadcrumbList`, `WebApplication`), pratinjau OpenGraph `og-image.jpg` (`1200×630`), ikon aplikasi, dan `manifest.webmanifest`.

## Cakupan Dokumentasi (21 Bab Lengkap)

- **Mulai Cepat**: Pengenalan UNUL & Enki Engine, Ekosistem Induk *Trilogi Suci* (`LinuxDNC`, `DESI UI`, `GAS` vs `IDA`, `.sabu` & `.kk` *Kantong Kempes*), serta Kompilasi GCC & CLI Kenangan (`.ingatan-unul`).
- **Inti Bahasa**: Sintaksis Dasar (`takdir.soft` / `takdir.hard`), Hukum Karma & Siklus (`jika`, `kecuali`, `cocokkan`, `siklus`, `effort`, `jadwal`), Fungsi Panah (`=>`) & Pipa Aliran (`|>`), Filosofi Non-Dualitas (`hampa` *Three-Valued Logic*, `ko`/`ku`, mesin waktu `balikan`), serta Hukum Tabu (`coba/tabu/tebus/pasrah`) & 14 Katalog *Kiamat Presisi*.
- **Sistem & Memori**: Kolam Arena Statis 5 MB vs Heap Dinamis, Bedah Internal Mesin C (`enki_lexer.c`, `harapkan_token` di `enki_parser.c`, `AST_FUNGSI_PANAH`, polimorfisme `panjang.c`), Radar 5-Jalur `sowan` (`.unll`), Utas Paralel & `ENKI_PORTAL`, serta Peta Jalan Kompilator **LLVM** (`unul masak`, `libunul_rt.a`) & **UNCLE IDE**.
- **UI, Data & OS**: Antarmuka Deklaratif **OTIM + SNUL** (Pola State Router *Mini-RAM*, `<areanulis>` scroll wheel, jembatan `.teks_input`), 5 Studi Kasus Game TUI & Aplikasi GUI Raylib, Database **Imah** (9 Tingkat Kosmologi Urantia & Brankas `.choe`), Jaringan HTTP (Penjaga Regex POSIX C) & Manipulasi `ENKI_BLOB`, serta Arsitektur Sistem Berkas **DUFS / QFS / LELA** (`0x44554653`, *Polyglot Superposition*, & 12-Passphrase *Secure Erase*).
- **Referensi & Deploy**: Kamus 60+ Fungsi Bawaan C, Panduan Ekstensi **VS Code / VSCodium** (`wisatamasalalu.unul-lang` di Open VSX) & QA Fuzzing, serta Auto-Deploy Multi-Platform (**Cloudflare Workers OpenNext**, GitHub Pages, Vercel, Netlify, dan ekspor ZIP Mintlify).

## Menjalankan Secara Lokal

1. Pasang dependensi:
   ```bash
   npm install
   # atau: bun install
   ```
2. Salin konfigurasi lingkungan dan isi `GEMINI_API_KEY` (opsional untuk fitur chat/gambar AI):
   ```bash
   cp .env.example .env.local
   ```
3. Jalankan server pengembangan atau pengujian unit:
   ```bash
   npm run dev
   npm test
   ```

## Deployment ke Cloudflare Workers (`wisatamasalalu`)

Repositori ini telah dikonfigurasi penuh dengan `@opennextjs/cloudflare` melalui [`wrangler.jsonc`](./wrangler.jsonc), [`open-next.config.ts`](./open-next.config.ts), dan [`scripts/build.mjs`](./scripts/build.mjs):

- **Worker Name & Self-Reference**: `"name": "wisatamasalalu"` dan `WORKER_SELF_REFERENCE -> "wisatamasalalu"` telah diselaraskan di `package.json`, `bun.lock`, dan `wrangler.jsonc` (mencegah Cloudflare API Error `10143`).
- **R2 Incremental Cache & Regional Cache**: `open-next.config.ts` mengaktifkan `withRegionalCache(r2IncrementalCache, { mode: 'long-lived', shouldLazilyUpdateOnCacheHit: true })` yang terikat ke bucket R2 `ai-studio-applet-opennext-cache` melalui binding `NEXT_INC_CACHE_R2_BUCKET` di `wrangler.jsonc` (otomatis mengisi prefix `incremental-cache/<BUILD_ID>/` dengan latensi edge rendah).
- **Workers KV (`UNUL_KV`)**: Mendukung shortlink Kiamat Lab (`/p/[id]`) serta cache respons AI chat & Studio Gambar.
- **Cloudflare Workers Builds (Git CI)**: Mendukung pengaturan langsung `Build command: bun run build` dan `Deploy command: npx wrangler deploy`. Saat `WORKERS_CI=1` terdeteksi, `scripts/build.mjs` otomatis membangun bundel `.open-next/worker.js` dan `.open-next/assets`.
- **Environment Secret**: Tambahkan `GEMINI_API_KEY` pada **Worker > Settings > Variables and Secrets** di Dashboard Cloudflare untuk mengaktifkan Asisten AI & Studio Gambar di produksi.

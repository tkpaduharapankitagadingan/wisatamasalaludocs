# Perbaikan Navigasi Bebas RSC, Auto-Deploy Multi-Platform, Ekspor Paket MDX Mintlify & Dokumentasi Game TUI/GUI UNUL

Pembaruan ini menghilangkan galat `Failed to fetch RSC payload` secara permanen melalui mesin navigasi sisi-klien instan yang tetap mempertahankan URL multi-halaman bersih, menambahkan konfigurasi otomatis lintas platform hosting via templat variabel lingkungan, serta memperkaya portal dokumentasi UNUL dengan pengemas arsip MDX Mintlify siap pakai dan panduan lengkap 5 proyek game TUI & GUI nyata dari repositori `wisatamasalalu/unul`.

---

## Keputusan Pengguna & Konfirmasi Penting

> [!IMPORTANT]
> Seluruh keputusan utama berikut telah dikonfirmasi pada tahap klarifikasi sebelumnya dan menjadi dasar arsitektur pembaruan ini. Silakan tinjau sebelum eksekusi dimulai.

- **Keputusan Terkonfirmasi 1 — Navigasi Instan Bebas RSC + Kompatibilitas Multi-Halaman**: Seluruh perpindahan antarhalaman (Beranda, Dokumentasi per topik, Lab Kiamat, dan Studio Aset) berjalan instan di memori klien menggunakan History API tanpa satu pun permintaan background `?_rsc` maupun `router.push` berbasis payload RSC, sementara setiap rute tetap tersedia sebagai entri statis yang bisa dibuka langsung atau di-refresh.
- **Keputusan Terkonfirmasi 2 — Auto-Konfigurasi Multi-Platform Deployment**: Sistem build membaca variabel lingkungan standar (seperti target platform, subpath repositori, dan status fitur AI) secara otomatis sehingga satu basis kode yang sama dapat langsung di-deploy ke GitHub Pages (static export), Vercel, Netlify, Cloudflare Pages, maupun server mandiri AI Studio tanpa mengedit kode sumber secara manual.
- **Keputusan Terkonfirmasi 3 — Paket Unduh MDX Mintlify Siap Pakai**: Pengunjung di halaman Panduan Deploy & Mintlify dapat meninjau langsung seluruh berkas `.mdx` ber-frontmatter Mintlify beserta konfigurasi navigasi dan mengunduhnya sekaligus dalam satu paket arsip ZIP siap unggah ke repositori Mintlify.
- **Keputusan Terkonfirmasi 4 — Dokumentasi Lengkap Contoh Game TUI & GUI UNUL**: Menambahkan bab dokumentasi khusus yang membedah 5 contoh aplikasi interaktif nyata dari repositori `wisatamasalalu/unul` (Snake Sakti, Flappy Kotak Sakti, Tic-Tac-Toe PvP & Bot, Monster CLI UNULZILLA, serta Todo GUI Multi-User SPA) lengkap dengan pola arsitektur, kontrol tombol, dan penyimpanan `.imah`.
- **Default yang Direkomendasikan — Perilaku Fitur AI pada Mode Static Export (GitHub Pages)**: Karena GitHub Pages hanya melayani berkas statis tanpa runtime server untuk melindungi kunci API, saat mode static export aktif, tombol Asisten AI dan Studio Gambar otomatis menampilkan status informatif mode statis (sambil tetap menjaga Simulator Kiamat, Pencarian Cepat `⌘K`, Eksportir Banner SVG, dan Unduh Paket MDX 100% berjalan luring di browser). Pada Vercel, Netlify, Cloudflare Pages, dan AI Studio, rute proxy AI sisi-server tetap aktif penuh.

---

## 1. Gambaran Umum & Konsep Inti

- **Apa yang Dilakukan**: Menyempurnakan portal dokumentasi resmi UNUL bergaya Mintlify agar tahan banting terhadap pembatasan iframe maupun hosting statis (nol galat jaringan RSC), mampu beradaptasi otomatis dengan target hosting melalui templat konfigurasi lingkungan, menyediakan ekspor dokumentasi ke format MDX Mintlify sekali klik, serta menjadi referensi terlengkap untuk membangun game terminal (TUI) dan aplikasi antarmuka desktop (GUI Raylib) di UNUL.
- **Target Pengguna**: Developer Indonesia yang mengeksplorasi bahasa pemrograman UNUL, kontributor repositori `@wisatamasalalu`, serta pengelola dokumentasi yang ingin memublikasikan portal UNUL ke GitHub Pages, Netlify, Vercel, Cloudflare Pages, atau platform Mintlify resmi.
- **Nilai Utama**: Pengalaman membaca dokumentasi yang terasa secepat aplikasi native tanpa kedipan atau galat jaringan di konsol, dikombinasikan dengan jalur publikasi fleksibel ("tulis sekali, deploy di mana saja") dan contoh kode game nyata yang langsung bisa dipelajari serta disimulasikan.

---

## 2. Pengalaman Pengguna & Desain Visual

### Alur Pengguna Utama
1. **Navigasi Lintas Halaman Nol-Latensi**: Dari Beranda, pengguna mengklik menu bilah atas, kartu fitur, tautan sidebar dokumentasi, hasil pencarian `⌘K`, atau tautan sebelumnya/berikutnya. URL di bilah alamat berubah secara akurat (termasuk dukungan tombol Back/Forward browser dan Ctrl/Cmd+Click untuk tab baru), sementara konten langsung berganti dengan transisi halus tanpa memicu permintaan jaringan RSC apa pun.
2. **Eksplorasi Bab Game TUI & GUI UNUL**: Di sidebar dokumentasi kategori *UI, Data & OS*, pengguna membuka bab baru **Contoh Game TUI & GUI**. Pengguna dapat berpindah antar tab studi kasus (*Snake Sakti*, *Flappy Kotak Sakti*, *Tic-Tac-Toe PvP & Bot*, *UNULZILLA Monster CLI*, dan *Todo GUI Multi-User*), menyalin potongan kode asli, membaca pembedahan fungsi layar/input (`layar_alternatif_buka`, `layar_piksel`, `layar_baca_tombol`, `coba/tabu`), atau langsung membuka simulasi logika ke Lab Kiamat.
3. **Pratinjau & Unduh Paket MDX Mintlify**: Pada halaman **Deploy & Mintlify**, selain panduan auto-konfigurasi untuk GitHub Pages, Vercel, Netlify, dan Cloudflare Pages, terdapat panel *Ekspor Paket Mintlify*. Pengguna dapat memilih berkas `.mdx` mana saja (atau `docs.json` / `README.md`) untuk dilihat pratinjau sumbernya, menyalin isinya, mengunduh berkas tunggal, atau menekan **Unduh Paket ZIP Mintlify** untuk mendapatkan seluruh struktur dokumentasi siap push.

### Identitas Visual & Tema
- **Arah Estetika**: Dokumentasi teknis bergaya editorial modern terinspirasi Mintlify — bersih, presisi tinggi, dengan ritme ruang kosong lapang dan kontras tipografi yang tajam baik di mode terang maupun gelap.
- **Palet Warna & Suasana**: Mempertahankan sistem token Tailwind terpadu dengan latar utama terang bersih (`--background`: `#FFFFFF` / permukaan `#F8FAFC`) dan gelap obsidian lembut (`--background`: `#090D0B` / permukaan `#0F1613`), aksen utama hijau zamrud khas dokumentasi teknis (`--primary`: `#0D9373` / `#10B981`), serta warna semantik untuk diagnostik kesalahan (merah lembut untuk *Kiamat Sintaksis* dan amber untuk *Panduan Cerdas*).
- **Tipografi & Hierarki**: Kombinasi `Plus Jakarta Sans` untuk tajuk berkarakter geometris, `DM Sans` untuk teks paragraf dokumentasi yang nyaman dibaca dalam durasi panjang, dan `JetBrains Mono` untuk seluruh blok kode UNUL, struktur MDX, serta keluaran terminal simulasi.
- **Tata Letak & Komponen**: Mempertahankan bilah navigasi 3 zona yang ramping, tata letak dokumentasi 3 kolom (sidebar kiri lengket dengan pengalih tema tetap terlihat, kolom baca tengah proporsional, dan daftar isi kanan aktif), tanpa elemen pil dekoratif statis atau indikator status telemetri palsu.

### Umpan Balik Interaktif & Gerak
- Transisi antar tampilan halaman menggunakan animasi halus (`motion`) dengan durasi singkat serta gulir otomatis ke atas (atau ke jangkar heading `#id` yang dituju).
- Umpan balik instan saat menyalin kode, mengganti tab game, memfilter berkas MDX, atau mengunduh paket ZIP (ikon centang konfirmasi sementara tanpa dialog pop-up mengganggu).
- Pemulihan ramah saat rute tidak dikenal atau saat fitur AI diakses dalam mode hosting statis (menampilkan banner penjelasan yang jujur beserta alternatif fitur lokal yang tetap berfungsi).

---

## 3. Keputusan Produk & Pertimbangan Teknis

### Keputusan 1 — Penghapusan Total Permintaan RSC via Shell Navigasi Klien Terpadu
- **Pendekatan Terpilih**: Membungkus seluruh halaman utama aplikasi dalam satu *Portal Shell* sisi-klien terpadu yang mengelola rute aktif melalui `window.history.pushState` dan event `popstate`, serta mengganti seluruh tautan navigasi internal berbasis framework router dengan tautan HTML standar yang diintersepsi secara selektif oleh handler klien.
- **Alasan**: Menghilangkan akar penyebab galat `Failed to fetch RSC payload` (`TypeError: Failed to fetch`) baik di dalam sandbox iframe maupun saat diakses dari hosting statis, sambil tetap menjaga URL yang ramah SEO, dapat di-bookmark, dan mendukung navigasi langsung/reload di setiap rute.
- **Alternatif yang Dipertimbangkan**: Hanya mematikan `prefetch={false}` pada tautan bawaan Next.js tetap memicu fetch RSC saat tautan diklik; sedangkan menggunakan reload penuh browser di setiap klik membuat perpindahan halaman terasa lambat dan memutus status tema/laci asisten.

### Keputusan 2 — Auto-Konfigurasi Deployment Berbasis Variabel Lingkungan
- **Pendekatan Terpilih**: Menyediakan modul pendeteksi lingkungan terpusat yang membaca satu variabel target utama (`DEPLOY_TARGET=auto`) serta indikator bawaan penyedia hosting (`GITHUB_ACTIONS`, `VERCEL`, `NETLIFY`, `CF_PAGES`), ditambah dukungan subpath repositori (`NEXT_PUBLIC_BASE_PATH`) dan sakelar fitur AI (`NEXT_PUBLIC_ENABLE_AI`).
- **Alasan**: Pengguna cukup menyalin templat `.env.example` atau langsung menautkan repositori ke penyedia hosting pilihan; sistem otomatis memilih mode static export untuk GitHub Pages (dengan trailing slash dan awalan subpath konsisten pada seluruh tautan) atau mode server penuh untuk Vercel, Netlify, Cloudflare Pages, dan AI Studio, tanpa perlu mencabangkan kode.
- **Alternatif yang Dipertimbangkan**: Membuat beberapa berkas konfigurasi terpisah per penyedia hosting berisiko membingungkan pengguna dan mudah tidak sinkron saat ada pembaruan.

### Keputusan 3 — Pembuatan Arsip ZIP MDX Mintlify Murni di Sisi Klien
- **Pendekatan Terpilih**: Membangun generator MDX dan penyusun arsip ZIP standar (metode *store* tanpa kompresi eksternal dengan CRC-32 presisi) murni dalam TypeScript tanpa menambah pustaka pihak ketiga berat.
- **Alasan**: Menghasilkan arsip `.zip` asli berisi `docs.json`, `README.md`, serta seluruh berkas `.mdx` berformat komponen Mintlify (`<Note>`, `<Warning>`, `<Tip>`, `<CodeGroup>`) secara instan bahkan dalam mode offline/GitHub Pages, mudah diuji lewat unit test, dan menjaga ukuran bundle tetap ringan.
- **Alternatif yang Dipertimbangkan**: Menambah pustaka pengarsipan besar atau bergantung pada endpoint API server untuk merakit ZIP akan gagal saat portal di-deploy secara statis di GitHub Pages.

### Keputusan 4 — Kurasi 5 Studi Kasus Game TUI & GUI Berbasis Kode Sumber Asli
- **Pendekatan Terpilih**: Mendokumentasikan langsung pola nyata dari lima proyek contoh repositori `wisatamasalalu/unul` (*Snake*, *Flappy*, *Tic-Tac-Toe*, *Monster CLI*, dan *Todo GUI Multi-User*) dengan penjelasan arsitektur siklus frame, input non-blocking, styling `.otim`/`.snul`, serta penanganan galat penyimpanan `.imah`.
- **Alasan**: Repositori asli belum memiliki README maupun dokumentasi resmi; membedah langsung contoh-contoh paling kompleks memberi pemahaman praktis kepada developer mengenai cara kerja kanvas terminal piksel warna heksadesimal maupun GUI Raylib di UNUL.

---

## 4. Arsitektur Teknis & Strategi Data *(Referensi Teknis)*

### Diagram Arsitektur & Hirarki Komponen

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    Lapisan Konfigurasi Auto-Deploy                      │
│   Variabel Lingkungan (.env.example) ──► Detektor Platform Terpusat     │
│   [auto | github-pages | vercel | netlify | cloudflare | standalone]    │
│   Menentukan: Mode Output, Base Path URL, & Status Ketersediaan AI      │
└──────────────────────────────────┬──────────────────────────────────────┘
                                   │
                                   ▼
┌─────────────────────────────────────────────────────────────────────────┐
│              Entri Rute Statis (Beranda, Docs, Lab, Studio)             │
│        Menyediakan Metadata SEO & Status Rute Awal Tanpa RSC Fetch      │
└──────────────────────────────────┬──────────────────────────────────────┘
                                   │
                                   ▼
┌─────────────────────────────────────────────────────────────────────────┐
│             Portal Shell Terpadu & Kontroler Navigasi Klien             │
│   • Sinkronisasi URL (History API pushState / popstate + Base Path)     │
│   • Komponen Tautan Bebas-RSC (<a> standar + intersepsi klik klien)     │
│   • Status Global: Tema Terang/Gelap, Pencarian ⌘K, Laci Asisten AI     │
├──────────────────┬──────────────────┬──────────────────┬────────────────┤
│  Tampilan        │  Tampilan        │  Tampilan        │  Tampilan      │
│  Beranda         │  Dokumentasi     │  Lab Kiamat      │  Studio Aset   │
│  • Hero & Bento  │  • 15 Bab Docs   │  • Simulator     │  • 8 Rasio     │
│  • Demo Kiamat   │  • Bab Game TUI  │    UNUL & Typo   │    Aspek       │
│                  │    & GUI (5 App) │  • Log Diary     │  • Ekspor SVG  │
│                  │  • Panel Unduh   │                  │    & AI Image  │
│                  │    ZIP Mintlify  │                  │                │
└──────────────────┴────────┬─────────┴──────────────────┴───────┬────────┘
                            │                                    │
                            ▼                                    ▼
┌──────────────────────────────────────────┐  ┌───────────────────────────┐
│   Modul Murni Sisi Klien (Teruji Unit)   │  │  Proxy Server (Non-Static)│
│   • Generator MDX Mintlify & docs.json   │  │  • Chat Multi-Turn +      │
│   • Penyusun Arsip ZIP (CRC-32 Murni)    │  │    Google Search Grounding│
│   • Mesin Lexer & Kiamat Hint UNUL       │  │  • Generator Gambar AI    │
│   • Pencarian Dokumentasi & Built-in     │  │  (Aktif di Server/Cloud,  │
│                                          │  │   Info Mode Statis di GH) │
└──────────────────────────────────────────┘  └───────────────────────────┘
```

### Model Data & Status
- **Status Navigasi Klien**: Menyimpan path logis saat ini (relatif terhadap `basePath` jika aktif), hash bagian aktif (`#id`), dan fungsi transisi `navigate(to)` yang memperbarui riwayat browser tanpa memanggil payload server RSC.
- **Katalog Dokumentasi UNUL (15 Halaman)**: Diperluas dengan entri bab *Contoh Game TUI & GUI* yang menyimpan metadata studi kasus, kode asli terformat, tabel fungsi kanvas terminal (`layar_alternatif_buka`, `layar_piksel`, `layar_cetak`, `layar_baca_tombol`), serta pola arsitektur hibrida `.otim` + `.snul` + `.imah`.
- **Bundel Ekspor Mintlify**: Representasi terstruktur daftar berkas virtual (`path`, `content`, `category`) yang mencakup `docs.json`, `README.md`, dan 15 berkas `.mdx` siap pakai, sekaligus menjadi sumber tunggal baik untuk pratinjau antarmuka maupun pembuatan arsip ZIP biner.
- **Konfigurasi Lingkungan Terpadu**: Objek hasil resolusi platform berisi nama target aktif, mode ekspor statis (boolean), awalan jalur URL (`basePath`), dan status aktivasi endpoint AI (`aiEnabled`).

### Pemetaan Interaksi Komponen & Perubahan Status
- **Klik Tautan Internal (Navbar, Sidebar, Kartu, Pencarian `⌘K`, Footer)**: Memvalidasi apakah tombol modifier (Ctrl/Cmd/Shift) ditekan; jika tidak, membatalkan navigasi bawaan browser, memperbarui path aktif di konteks navigasi klien, memanggil `history.pushState`, menutup modal/menu mobile, dan menggulir ke posisi atas atau jangkar heading terkait.
- **Tombol Back/Forward Browser**: Listener `popstate` membaca `window.location.pathname` (menghapus prefiks `basePath` bila ada) dan langsung menyelaraskan tampilan aktif tanpa permintaan server.
- **Pemilih Studi Kasus Game TUI & GUI**: Memilih salah satu dari 5 game mengganti pratinjau kode, daftar fungsi kunci yang digunakan, alur siklus permainan, serta tombol salin kode / kirim cuplikan ke Lab Kiamat secara langsung.
- **Eksportir Paket MDX Mintlify**:
  - Memilih berkas pada daftar bundel memperbarui panel pratinjau kode MDX beserta ukuran berkas.
  - Tombol *Salin* menyalin konten berkas terpilih ke clipboard dengan konfirmasi visual.
  - Tombol *Unduh Berkas Ini* mengunduh berkas `.mdx` / `.json` / `.md` tunggal.
  - Tombol *Unduh Paket ZIP Mintlify* merakit arsip ZIP biner di memori browser dan memicu pengunduhan `unul-mintlify-docs.zip` secara instan.
- **Deteksi Mode Statis pada Asisten AI & Studio Gambar**: Saat berjalan di lingkungan static export (tanpa backend API), komponen klien tetap berfungsi aman dengan menampilkan pemberitahuan status hosting statis yang jelas serta mengarahkan pengguna ke fitur lokal (Simulator Kiamat, Pencarian `⌘K`, dan Ekspor Banner SVG).

### Siklus Deployment & Integrasi
- **GitHub Pages (`DEPLOY_TARGET=github-pages` atau otomatis di GitHub Actions)**: Mengaktifkan ekspor HTML statis (`trailingSlash` aktif, dukungan `NEXT_PUBLIC_BASE_PATH="/nama-repo"`), menyertakan panduan alur kerja GitHub Actions yang mengecualikan rute API server saat build statis agar proses build selalu sukses bersih.
- **Vercel / Netlify / Cloudflare Pages / AI Studio (`DEPLOY_TARGET=auto` / `standalone`)**: Menjalankan aplikasi penuh dengan rute server-side proxy Gemini API (`gemini-4-hydrogen` dengan Google Search Grounding untuk chat dan `gemini-nano-banana-2.1` untuk studio gambar) menggunakan `process.env.GEMINI_API_KEY` secara aman di sisi server.
- **Verifikasi Otomatis**: Pengujian unit untuk resolver auto-config, generator MDX Mintlify, penyusun arsip ZIP, mesin UNUL, dan pencarian dokumentasi; dilanjutkan dengan pemeriksaan build, lint, serta verifikasi browser langsung guna memastikan nol permintaan `?_rsc` dan nol galat konsol di seluruh alur navigasi.

import type { BuiltinFunctionSpec, SearchableDocItem } from './docs-search';

export interface DocCodeTab {
  label: string;
  language: string;
  filename?: string;
  code: string;
}

export interface DocCallout {
  variant: 'info' | 'warning' | 'tip' | 'danger';
  title: string;
  body: string;
}

export interface DocTable {
  headers: string[];
  rows: string[][];
}

export interface DocSection {
  id: string;
  heading: string;
  paragraphs: string[];
  codeTabs?: DocCodeTab[];
  callout?: DocCallout;
  table?: DocTable;
  bullets?: string[];
}

export interface DocPage extends SearchableDocItem {
  readingMinutes: number;
  sourceFiles: string[];
  lead: string;
  sections: DocSection[];
  showBuiltinExplorer?: boolean;
  showKiamatCatalog?: boolean;
  showDeployExport?: boolean;
  showGameShowcase?: boolean;
}

export interface UnulGameExample {
  id: string;
  title: string;
  mode: 'TUI Kanvas Piksel' | 'TUI Interaktif' | 'Hibrida TUI + OTIM/SNUL' | 'GUI Desktop Raylib';
  repoPath: string;
  controls: string;
  persistence: string;
  keyApis: string[];
  summary: string;
  architectureNotes: string[];
  code: string;
  sandboxCode: string;
}

export interface KiamatHintCatalogEntry {
  code: string;
  title: string;
  origin: string;
  triggerExample: string;
  compilerMessage: string;
  smartHint: string;
  solutionCode: string;
}

export const DOC_GROUPS: { title: string; slugs: string[] }[] = [
  { title: 'Mulai Cepat', slugs: ['pendahuluan', 'ekosistem-linuxdnc', 'instalasi-cli'] },
  {
    title: 'Inti Bahasa',
    slugs: ['sintaksis-dasar', 'aliran-kontrol', 'fungsi-pipa', 'non-dualitas-kosong', 'hukum-tabu'],
  },
  {
    title: 'Sistem & Memori',
    slugs: [
      'memori-array',
      'bedah-mesin-c',
      'pustaka-sowan',
      'konkurensi-portal',
      'kompilator-llvm-bundling',
    ],
  },
  {
    title: 'UI, Data & OS',
    slugs: [
      'otim-snul-ui',
      'contoh-game-tui-gui',
      'imah-kripto-anu',
      'jaringan-os-biner',
      'arsitektur-dufs',
    ],
  },
  {
    title: 'Referensi & Deploy',
    slugs: ['referensi-bawaan', 'ekstensi-vscodium-tooling', 'deploy-mintlify'],
  },
];

export const UNUL_BUILTIN_FUNCTIONS: BuiltinFunctionSpec[] = [
  // I/O & Interaktif
  {
    name: 'ketik',
    category: 'I/O & Interaktif',
    signature: 'ketik(nilai)',
    description: 'Mencetak teks, angka, array, atau objek ke stdout. Dapat menerima data langsung dari operator pipa (|>).',
    example: 'ketik("Halo Dimensi UNUL")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'dengar',
    category: 'I/O & Interaktif',
    signature: 'dengar()',
    description: 'Membaca satu baris input dari stdin tanpa prompt. Sering dipasangkan dengan pipa aliran.',
    example: 'dengar() |> huruf_besar() |> ketik()',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'tanya',
    category: 'I/O & Interaktif',
    signature: 'tanya(prompt)',
    description: 'Menampilkan prompt interaktif di terminal dan mengembalikan teks jawaban pengguna.',
    example: 'takdir.soft nama = tanya("Masukkan nama: ")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'bisik',
    category: 'I/O & Interaktif',
    signature: 'bisik(prompt)',
    description: 'Membaca input rahasia (kata sandi / kunci kripto) dengan menonaktifkan echo terminal.',
    example: 'takdir.soft sandi = bisik("Kunci Rahasia: ")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'debug',
    category: 'I/O & Interaktif',
    signature: 'debug(nilai)',
    description: 'Menampilkan tipe internal EnkiObject dan struktur mentah variabel untuk keperluan inspeksi.',
    example: 'debug(pengguna)',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'evaluasi',
    category: 'I/O & Interaktif',
    signature: 'evaluasi(kode_teks)',
    description: 'Mengeksekusi string kode UNUL secara dinamis di dalam konteks RAM Enki saat ini.',
    example: 'evaluasi("ketik(2 + 2)")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },

  // Teks & Konversi
  {
    name: 'huruf_besar',
    category: 'Teks & Konversi',
    signature: 'huruf_besar(teks)',
    description: 'Mengubah seluruh huruf pada teks menjadi kapital. Mendukung input dari pipa (|>).',
    example: '"unul" |> huruf_besar() |> ketik()',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'huruf_kecil',
    category: 'Teks & Konversi',
    signature: 'huruf_kecil(teks)',
    description: 'Mengubah seluruh huruf pada teks menjadi huruf kecil. Mendukung input dari pipa (|>).',
    example: 'huruf_kecil("ENKI ENGINE")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'udang',
    category: 'Teks & Konversi',
    signature: 'udang(teks)',
    description: 'Sihir sandi udang: membalik urutan seluruh karakter dalam teks.',
    example: 'udang("halo")  ^^ hasil: "olah"',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'ganti_teks',
    category: 'Teks & Konversi',
    signature: 'ganti_teks(teks, cari, ganti)',
    description: 'Mengganti kemunculan substring tertentu dengan teks baru.',
    example: 'ganti_teks("Halo Dunia", "Dunia", "UNUL")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'pecah_teks',
    category: 'Teks & Konversi',
    signature: 'pecah_teks(teks, pemisah)',
    description: 'Memecah string menjadi Enki Array berdasarkan delimiter tertentu.',
    example: 'pecah_teks("a,b,c", ",")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'cocok',
    category: 'Teks & Konversi',
    signature: 'cocok(teks, pola_regex)',
    description: 'Mencocokkan string terhadap ekspresi reguler POSIX (regex.h) dan mengembalikan 1 jika cocok.',
    example: 'cocok("enki@unul.id", "^[a-z]+@")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'ke_hex',
    category: 'Teks & Konversi',
    signature: 'ke_hex(angka)',
    description: 'Mengonversi bilangan desimal atau biner ke representasi heksadesimal.',
    example: 'ke_hex(255)  ^^ "0xFF"',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'ke_oktal',
    category: 'Teks & Konversi',
    signature: 'ke_oktal(angka)',
    description: 'Mengonversi bilangan ke representasi oktal (basis 8).',
    example: 'ke_oktal(64)',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'ke_biner',
    category: 'Teks & Konversi',
    signature: 'ke_biner(angka)',
    description: 'Mengonversi bilangan ke string biner (basis 2).',
    example: 'ke_biner(15)  ^^ "0b1111"',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'ke_angka / ke_desimal',
    category: 'Teks & Konversi',
    signature: 'ke_angka(nilai)',
    description: 'Mengonversi string angka, heksadesimal, atau biner menjadi tipe ENKI_ANGKA (double).',
    example: 'ke_angka("42.5")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'bulatkan',
    category: 'Teks & Konversi',
    signature: 'bulatkan(angka)',
    description: 'Membulatkan angka pecahan ke bilangan bulat terdekat.',
    example: 'bulatkan(3.7)  ^^ 4',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'ke_ascii',
    category: 'Teks & Konversi',
    signature: 'ke_ascii(karakter)',
    description: 'Mengambil kode integer ASCII dari karakter pertama teks.',
    example: 'ke_ascii("A")  ^^ 65',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'dari_ascii / ke_karakter',
    category: 'Teks & Konversi',
    signature: 'dari_ascii(kode)',
    description: 'Mengubah kode integer ASCII kembali menjadi karakter teks.',
    example: 'dari_ascii(65)  ^^ "A"',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },

  // Array & Memori
  {
    name: 'ko',
    category: 'Array & Memori',
    signature: 'ko(...elemen)',
    description: 'Menciptakan array dinamis di Heap. Wajib mengaktifkan pragma "untuk array.dinamis".',
    example: 'takdir.soft daftar = ko("Air", "Api")',
    sourceFile: 'src/core/array/ko.c',
  },
  {
    name: 'ku',
    category: 'Array & Memori',
    signature: 'ku(...elemen)',
    description: 'Menciptakan array statis di Kolam Arena 5 MB. Wajib mengaktifkan pragma "untuk array.statis".',
    example: 'takdir.soft matriks = ku(10, 20, 30)',
    sourceFile: 'src/core/array/ku.c',
  },
  {
    name: 'panjang',
    category: 'Array & Memori',
    signature: 'panjang(koleksi_atau_teks)',
    description: 'Mengembalikan jumlah elemen array, jumlah properti objek, atau panjang karakter string.',
    example: 'panjang("Enki")  ^^ 4',
    sourceFile: 'src/core/array/panjang.c',
  },
  {
    name: 'ambil_array',
    category: 'Array & Memori',
    signature: 'ambil_array(array, indeks)',
    description: 'Mengambil elemen array pada indeks berbasis 1 secara aman.',
    example: 'ambil_array(daftar, 1)',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'tambah_array',
    category: 'Array & Memori',
    signature: 'tambah_array(array, nilai)',
    description: 'Menambahkan elemen baru ke ujung array dinamis.',
    example: 'tambah_array(daftar, "Angin")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },

  // Kripto & Rahasia
  {
    name: 'hash',
    category: 'Kripto & Rahasia',
    signature: 'hash(teks, garam?)',
    description: 'Menghasilkan sidik jari hash kriptografis dari string, mendukung garam (salt) untuk keamanan sandi.',
    example: 'hash("rahasia123", GARAM)',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'enkripsi / dekripsi',
    category: 'Kripto & Rahasia',
    signature: 'enkripsi(teks, kunci)',
    description: 'Mengenkripsi atau mendekripsi teks di memori dengan kunci rahasia.',
    example: 'enkripsi("Pesan penting", kunci)',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'enkripsi_berkas / dekripsi_berkas',
    category: 'Kripto & Rahasia',
    signature: 'enkripsi_berkas(sumber, kunci, target)',
    description: 'Menyegel file menjadi brankas biner eksklusif (.choe) jika target tanpa ekstensi, atau memulihkannya kembali.',
    example: 'enkripsi_berkas("data.csv", kunci, "brankas")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'tarik_rahasia / tarik_anu / secret',
    category: 'Kripto & Rahasia',
    signature: 'tarik_rahasia(nama_kunci)',
    description: 'Membaca nilai environment/secret dari file .anu setelah pragma "butuh .anu" diaktifkan.',
    example: 'takdir.hard KUNCI = tarik_rahasia("KUNCI_MUTLAK")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },

  // Berkas & Biner
  {
    name: 'cari',
    category: 'Berkas & Biner',
    signature: 'cari(nama_berkas)',
    description: 'Melacak koordinat jalur file pada sistem berkas lokal.',
    example: 'cari("pustaka.unll")',
    sourceFile: 'src/core_c/enki_file_system.c',
  },
  {
    name: 'baca',
    category: 'Berkas & Biner',
    signature: 'baca(path_berkas)',
    description: 'Membaca seluruh isi file teks ke dalam variabel ENKI_TEKS.',
    example: 'takdir.soft isi = baca("catatan.txt")',
    sourceFile: 'src/core_c/enki_file_system.c',
  },
  {
    name: 'tulis',
    category: 'Berkas & Biner',
    signature: 'tulis(path_berkas, konten)',
    description: 'Menulis string ke berkas target di harddisk.',
    example: 'tulis("log.txt", "Selesai")',
    sourceFile: 'src/core_c/enki_file_system.c',
  },
  {
    name: 'baca_biner / tulis_biner',
    category: 'Berkas & Biner',
    signature: 'baca_biner(path)',
    description: 'Membaca dan menulis byte mentah sebagai tipe ENKI_BLOB (mendukung steganografi & file media).',
    example: 'takdir.soft img = baca_biner("logo.png")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'panjang_biner / potong_biner / gabung_biner',
    category: 'Berkas & Biner',
    signature: 'gabung_biner(blob_a, blob_b)',
    description: 'Manipulasi buffer biner tingkat byte: ukur panjang, iris offset, dan gabungkan dua blob.',
    example: 'takdir.soft paket = gabung_biner(gambar, pesan_blob)',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'ke_base64 / dari_base64',
    category: 'Berkas & Biner',
    signature: 'ke_base64(blob_atau_teks)',
    description: 'Mengonversi data biner/teks ke format Base64 dan mendekodekannya kembali.',
    example: 'ke_base64(baca_biner("ikon.png"))',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },

  // Database Imah
  {
    name: 'ekspor / impor',
    category: 'Database Imah',
    signature: 'ekspor(objek, "berkas.imah")',
    description: 'Membekukan struktur EnkiObject bersarang ke berkas .imah dan mencairkannya kembali ke RAM.',
    example: 'ekspor(dewa, "kapsul_waktu.imah")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'tanam_imah',
    category: 'Database Imah',
    signature: 'tanam_imah(file_db, jalur_kunci, nilai)',
    description: 'Menyimpan atau memperbarui pasangan kunci bersarang (dot-notation) secara persisten di file .imah.',
    example: 'tanam_imah("database.imah", "pengguna.enki", hash_sandi)',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'tarik_imah',
    category: 'Database Imah',
    signature: 'tarik_imah(file_db, jalur_kunci)',
    description: 'Mengambil nilai kunci dari berkas .imah, mengembalikan "hampa" jika tidak ditemukan.',
    example: 'tarik_imah("database.imah", "pengguna.enki")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'cari_imah',
    category: 'Database Imah',
    signature: 'cari_imah(file_db, pola)',
    description: 'Mencari entri atau kunci yang cocok di dalam berkas database .imah.',
    example: 'cari_imah("tugas.imah", "selesai")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },

  // Jaringan & OS
  {
    name: 'ambil',
    category: 'Jaringan & OS',
    signature: 'ambil(url)',
    description: 'Melakukan HTTP GET menggunakan libcurl dan mengembalikan isi body respons sebagai teks.',
    example: 'takdir.soft res = ambil("https://api.github.com/repos/wisatamasalalu/unul")',
    sourceFile: 'src/core_c/enki_network.c',
  },
  {
    name: 'setor / ubah',
    category: 'Jaringan & OS',
    signature: 'setor(url, payload, header?)',
    description: 'Mengirim permintaan HTTP POST (setor) atau PUT (ubah) melalui libcurl.',
    example: 'setor("https://httpbin.org/post", "{\\"halo\\":1}")',
    sourceFile: 'src/core_c/enki_network.c',
  },
  {
    name: 'jalankan / eksekusi',
    category: 'Jaringan & OS',
    signature: 'eksekusi(perintah_shell)',
    description: 'Menjalankan perintah sistem operasi Linux/POSIX dan menangkap status atau outputnya.',
    example: 'takdir.soft os = eksekusi("uname -a")',
    sourceFile: 'src/core_c/enki_os.c',
  },
  {
    name: 'waktu / waktu_sekarang',
    category: 'Jaringan & OS',
    signature: 'waktu()',
    description: 'Mengembalikan timestamp UNIX (detik sejak epoch) dari jam sistem.',
    example: 'ketik(waktu())',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'acak',
    category: 'Jaringan & OS',
    signature: 'acak(min, maks)',
    description: 'Menghasilkan bilangan acak dalam rentang yang ditentukan.',
    example: 'takdir.soft dadu = acak(1, 6)',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },

  // UI: OTIM, SNUL & Layar
  {
    name: 'muat_otim',
    category: 'UI: OTIM, SNUL & Layar',
    signature: 'muat_otim(path_otim)',
    description: 'Mem-parsing berkas markup antarmuka .otim (#!datang ... pergi!#) menjadi pohon DOM UNUL.',
    example: 'takdir.soft ui = muat_otim("login.otim")',
    sourceFile: 'src/otim/otim_parser.c',
  },
  {
    name: 'muat_snul',
    category: 'UI: OTIM, SNUL & Layar',
    signature: 'muat_snul(path_snul)',
    description: 'Mem-parsing berkas stylesheet .snul (@selector, warna_latar, :hover) untuk TUI/GUI.',
    example: 'takdir.soft gaya = muat_snul("gaya.snul")',
    sourceFile: 'src/snul/snul_parser.c',
  },
  {
    name: 'tampilkan_gui',
    category: 'UI: OTIM, SNUL & Layar',
    signature: 'tampilkan_gui(dom_otim, gaya_snul, judul)',
    description: 'Merender jendela aplikasi desktop native berbasis Raylib + Raygui dan mengembalikan event interaksi.',
    example: 'takdir.soft respon = tampilkan_gui(ui_login, gaya_utama, "Portal UNUL")',
    sourceFile: 'src/gui/gui_renderer.c',
  },
  {
    name: 'tampilkan_tui',
    category: 'UI: OTIM, SNUL & Layar',
    signature: 'tampilkan_tui(dom_otim, gaya_snul)',
    description: 'Merender antarmuka OTIM + SNUL langsung di terminal (TUI) dengan pembersih crash otomatis.',
    example: 'tampilkan_tui(ui_beranda, gaya_utama)',
    sourceFile: 'src/cli/tui_renderer.c',
  },
  {
    name: 'retas_memori_dom',
    category: 'UI: OTIM, SNUL & Layar',
    signature: 'retas_memori_dom(dom_otim, id_elemen, teks_baru)',
    description: 'Memperbarui isi teks elemen DOM OTIM secara reaktif berdasarkan id sebelum frame berikutnya dirender.',
    example: 'retas_memori_dom(ui_login, "id_notif", "Sandi salah!")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'layar_bersih / layar_kursor / layar_cetak / layar_piksel',
    category: 'UI: OTIM, SNUL & Layar',
    signature: 'layar_kursor(x, y)',
    description: 'Primitif kanvas terminal berkecepatan tinggi untuk membangun game TUI seperti Snake dan Flappy Bird.',
    example: 'layar_alternatif_buka()\nlayar_kursor(10, 5)\nlayar_cetak("@")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'layar_baca_tombol',
    category: 'UI: OTIM, SNUL & Layar',
    signature: 'layar_baca_tombol()',
    description: 'Membaca tombol keyboard secara non-blocking untuk loop permainan real-time di terminal.',
    example: 'takdir.soft tombol = layar_baca_tombol()',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },

  // Konkurensi & Portal
  {
    name: 'buka_portal',
    category: 'Konkurensi & Portal',
    signature: 'buka_portal(kapasitas?)',
    description: 'Menciptakan channel komunikasi lintas-utas thread-safe (ENKI_PORTAL) dengan Mutex dan Condition Variable.',
    example: 'takdir.soft saluran = buka_portal()',
    sourceFile: 'src/core/enki_object.c',
  },
  {
    name: 'lempar',
    category: 'Konkurensi & Portal',
    signature: 'lempar(portal, data)',
    description: 'Mengirim objek ke dalam antrian portal dari sebuah utas latar belakang.',
    example: 'lempar(saluran, "Selesai diproses")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'tangkap',
    category: 'Konkurensi & Portal',
    signature: 'tangkap(portal)',
    description: 'Menunggu dan mengambil objek berikutnya dari portal secara aman antar-thread.',
    example: 'takdir.soft hasil = tangkap(saluran)',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'jeda',
    category: 'Konkurensi & Portal',
    signature: 'jeda(durasi_teks)',
    description: 'Menunda eksekusi utas saat ini sesuai satuan waktu (contoh: "500ms", "2s").',
    example: 'jeda("2s")',
    sourceFile: 'src/core_c/enki_scheduler.c',
  },
  {
    name: 'jalankan (meta-script)',
    category: 'I/O & Interaktif',
    signature: 'jalankan(teks_skrip)',
    description: 'Mengeksekusi string berisi skrip UNUL multi-baris secara penuh (meta-programming untuk Self-Hosting Batch Test Runner).',
    example: 'jalankan(baca("tests/tes_pipa.unul"))',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'balikan',
    category: 'Array & Memori',
    signature: 'balikan variabel / balikan(objek)',
    description: 'Mesin Waktu (Time Machine Undo & Deep-Copy): memutar kembali nilai takdir.soft ke riwayat mutasi sebelumnya atau mengkloning objek tanpa paradoks pointer.',
    example: 'status_server = "Menyala"\nbalikan status_server  ^^ kembali "Mati"',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'pasrah(variabel)',
    category: 'Array & Memori',
    signature: 'pasrah(variabel)',
    description: 'Membebaskan kavling memori variabel secara eksplisit dari RAM Enki (manual deallocation) sebelum program berakhir.',
    example: 'pasrah(buffer_besar)',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'ku(objek) / ko(objek)',
    category: 'Array & Memori',
    signature: 'ku(objek_kamus) / ko(objek_kamus)',
    description: 'Sihir Non-Dualisme pada ENKI_OBJEK: ku() mengekstrak daftar kunci (keys, butuh untuk array.statis) dan ko() mengekstrak daftar nilai (values, butuh untuk array.dinamis).',
    example: 'takdir.soft kunci = ku(harta)\ntakdir.soft isi = ko(harta)',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'huni / seru',
    category: 'Database Imah',
    signature: 'huni(objek, "berkas.imah") / seru("berkas.imah")',
    description: 'Ritual singkat 4-huruf berfilosofi Griya Urantia (padanan ringkas ekspor/impor) untuk menempatkan objek ke .imah dan menyerunya kembali ke RAM.',
    example: 'tanya("Nama dunia: ") |> huruf_besar() |> huni("dunia.imah")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'ke_json / dari_json',
    category: 'Teks & Konversi',
    signature: 'ke_json(objek) / dari_json(teks_json)',
    description: 'Serialisasi struktur EnkiObject menjadi string JSON standar dan penguraian balik respons REST API dari ambil()/setor().',
    example: 'takdir.soft obj = dari_json(ambil("https://api.github.com/zen"))',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'buat_folder / hapus_file / cek_file_ada',
    category: 'Berkas & Biner',
    signature: 'buat_folder(path) / cek_file_ada(path)',
    description: 'Utilitas manajemen direktori dan pemeriksaan eksistensi berkas untuk skrip installer sistem (GAS/IDA) maupun perkakas CLI.',
    example: 'jika cek_file_ada("backup") == 0 maka\n    buat_folder("backup")\nputus',
    sourceFile: 'src/core_c/enki_file_system.c',
  },
];

export const KIAMAT_HINT_CATALOG: KiamatHintCatalogEntry[] = [
  {
    code: 'DIMENSI-SOWAN-01',
    title: 'Penolakan Ekstensi .unul pada Perintah sowan',
    origin: 'src/core_c/enki_interpreter.c & unul.diary',
    triggerExample: 'sowan "pustaka.unul"',
    compilerMessage: "KIAMAT SINTAKSIS: Pustaka 'pustaka.unul' DITOLAK!",
    smartHint:
      "PERINGATAN DIMENSI: Sesuai Hukum Dasar UNUL, perintah 'sowan' HANYA untuk pustaka (.unll). Ekstensi '.unul' tidak diizinkan di jalur ini. SOLUSI: Gunakan 'baca()' jika ingin mengambil data.",
    solutionCode: 'sowan "pustaka.unll"  ^^ atau: takdir.soft isi = baca("pustaka.unul")',
  },
  {
    code: 'DIMENSI-RADAR-02',
    title: 'Pustaka .unll Tidak Ditemukan di 5 Jalur Radar',
    origin: 'src/core_c/enki_interpreter.c',
    triggerExample: 'sowan "hilang.unll"',
    compilerMessage: "KIAMAT SINTAKSIS: Pustaka 'hilang.unll' tidak ditemukan di alam manapun!",
    smartHint:
      'Radar UNUL menyisir 5 lokasi berurutan: (1) ./, (2) ./lib/, (3) /usr/lib/unul/ atau /opt/unul/lib/, (4) ~/.unul/lib/, (5) ~/.local/lib/unul/. Pastikan file ada atau gunakan cari().',
    solutionCode: '^^ Simpan pustaka di ./lib/modul.unll lalu panggil:\nsowan "modul.unll"',
  },
  {
    code: 'ENLIL-DIV0-03',
    title: 'Pembagian dengan Nol (Hukum Enlil)',
    origin: 'src/core_c/enki_interpreter.c (baris 1574–1585)',
    triggerExample: 'ketik(10 / 0)',
    compilerMessage: 'KIAMAT SINTAKSIS: Kehancuran Dimensi!',
    smartHint: 'Pembagian dengan nol (0) dilarang oleh Hukum Enlil! Bungkus operasi berisiko dalam blok coba ... tabu ... pasrah.',
    solutionCode: 'coba\n    ketik(10 / pembagi)\ntabu\n    ketik("Pembagi tidak boleh nol")\npasrah',
  },
  {
    code: 'TAKDIR-IMMUT-04',
    title: 'Pelanggaran Mutasi Variabel Abadi (takdir.hard)',
    origin: 'src/core_c/enki_interpreter.c (baris 1487)',
    triggerExample: 'takdir.hard PI = 3.14\nPI = 4',
    compilerMessage: 'KIAMAT SINTAKSIS: Hukum Takdir Dilanggar!',
    smartHint: 'Variabel abadi (takdir.hard) tidak bisa diubah setelah diciptakan. Gunakan takdir.soft untuk variabel yang dapat berubah.',
    solutionCode: 'takdir.soft nilai = 3.14\nnilai = 4',
  },
  {
    code: 'TYPO-FUZZY-05',
    title: 'Deteksi Salah Eja Variabel Otomatis (cari_saran_typo)',
    origin: 'src/core_c/enki_interpreter.c (baris 348 & 1361)',
    triggerExample: 'takdir.soft pengguna = "Enki"\nketik(penguna)',
    compilerMessage: "KIAMAT SINTAKSIS: Variabel 'penguna' tidak ditemukan. Apakah maksud Anda 'pengguna'?",
    smartHint: 'Mesin Enki menghitung jarak edit (fuzzy matching) terhadap seluruh kavling RAM aktif dan mengusulkan nama variabel terdekat.',
    solutionCode: 'takdir.soft pengguna = "Enki"\nketik(pengguna)',
  },
  {
    code: 'ARRAY-PRAGMA-06',
    title: 'Sihir Array Tertidur (Pragma Belum Aktif)',
    origin: 'src/core_c/enki_interpreter.c (baris 1817 & 1856)',
    triggerExample: 'takdir.soft arr = ko("A", "B")',
    compilerMessage: 'KIAMAT SINTAKSIS: Sihir Array Tertidur!',
    smartHint: "Gunakan pragma 'untuk array.dinamis' sebelum memakai ko(), atau 'untuk array.statis' sebelum memakai ku().",
    solutionCode: 'untuk array.dinamis\ntakdir.soft arr = ko("A", "B")',
  },
  {
    code: 'PARSER-BLOK-07',
    title: 'Blok Kehilangan Gerbang maka atau Penutup putus',
    origin: 'src/core_c/enki_parser.c (baris 769–1073)',
    triggerExample: 'jika x > 5 maka\n    ketik("Besar")',
    compilerMessage: "KIAMAT SINTAKSIS: Hukum Karma kehilangan ujung ('putus')!",
    smartHint: "Setiap blok percabangan (jika/cocokkan), siklus (siklus/effort/jadwal), dan fungsi wajib dibuka dengan 'maka' dan ditutup dengan 'putus'.",
    solutionCode: 'jika x > 5 maka\n    ketik("Besar")\nputus',
  },
  {
    code: 'PIPA-TARGET-08',
    title: 'Tujuan Operator Pipa (|>) Bukan Fungsi',
    origin: 'src/core_c/enki_parser.c (baris 526) & enki_interpreter.c (baris 1895)',
    triggerExample: 'huruf_besar()',
    compilerMessage: 'KIAMAT SINTAKSIS: Fungsi kehilangan objek sasaran!',
    smartHint: "Fungsi huruf_besar/huruf_kecil membutuhkan argumen teks langsung atau dialiri data dari pipa '|>', contoh: dengar() |> huruf_besar() |> ketik().",
    solutionCode: '"enki" |> huruf_besar() |> ketik()',
  },
  {
    code: 'JARINGAN-REGEX-09',
    title: 'Tautan Dimensi Tidak Sah pada ambil() / setor() (Penjaga Regex POSIX C)',
    origin: 'src/core_c/enki_interpreter.c & enki_network.c (<regex.h> REG_EXTENDED)',
    triggerExample: 'setor("tugas_lokal", data_pengguna)',
    compilerMessage: 'KIAMAT SINTAKSIS: Tautan Dimensi Tidak Sah!',
    smartHint:
      'Sebelum memanggil libcurl, penjaga dimensi memvalidasi URL terhadap pola ^https?://[a-zA-Z0-9\\-\\.]+\\.[a-zA-Z]{2,}(/.*)?$. Untuk mutasi data lokal gunakan tanam_imah() atau ekspor().',
    solutionCode: 'setor("https://api.urantia.id/tugas", data_pengguna)',
  },
  {
    code: 'PARSER-KURUNG-10',
    title: 'Kehilangan Tanda Kurung Tutup ")" (Penjaga harapkan_token)',
    origin: 'src/core_c/enki_parser.c (parse_pernyataan & parse_nilai_dasar)',
    triggerExample: 'ketik("Menyalakan Mesin DUFS..."',
    compilerMessage: 'KIAMAT SINTAKSIS: Hukum Tata Bahasa Dilanggar!',
    smartHint:
      "Fungsi harapkan_token(p, TOKEN_KURUNG_TUTUP, ...) mengawal 4 titik kritis: ketik(), panggilan fungsi umum, parameter ciptakan fungsi, dan kurung matematika agar tidak menelan token hingga EOF.",
    solutionCode: 'ketik("Menyalakan Mesin DUFS...")',
  },
  {
    code: 'MEMORI-KOLAM-11',
    title: 'Kolam Arena Statis 5 MB Habis (UKURAN_KOLAM_STATIS)',
    origin: 'src/core/enki_memory.c (enki_alokasi mode_dinamis = 0)',
    triggerExample: 'untuk array.statis\n^^ Alokasi beruntun melampaui batas 5 * 1024 * 1024 byte',
    compilerMessage: "KIAMAT MEMORI: Kolam Statis 5MB Habis! Gunakan 'untuk array.dinamis'.",
    smartHint:
      'Arena statis memotong satu balok RAM 5 MB tanpa free() per-elemen demi kecepatan setingkat kernel/driver. Untuk koleksi yang tumbuh tak terbatas, aktifkan pragma untuk array.dinamis.',
    solutionCode: 'untuk array.dinamis\ntakdir.soft koleksi_besar = ko()',
  },
  {
    code: 'OBJEK-GAIB-12',
    title: 'Akses Kunci/Indeks pada Induk Array atau Objek Gaib (ENKI_KOSONG)',
    origin: 'src/core_c/enki_interpreter.c (proteksi anti-Segfault)',
    triggerExample: 'takdir.soft hasil = hampa\ntakdir.soft ip = hasil["origin"]',
    compilerMessage: 'KIAMAT SINTAKSIS: Induk Array/Objek Gaib!',
    smartHint:
      'Anda mencoba membaca properti atau indeks dari variabel berwujud ENKI_KOSONG (hampa), misalnya saat respons jaringan gagal atau kunci .imah belum ada. Periksa dengan == hampa atau lindungi dengan coba ... tabu.',
    solutionCode: 'jika hasil != hampa maka\n    ketik(hasil["origin"])\nputus',
  },
  {
    code: 'ARRAY-KUNCI-13',
    title: 'Sihir Array Tertidur Saat Mengekstrak Kunci Objek dengan ku()',
    origin: 'src/core_c/enki_interpreter.c & tests/stress/tes_stress_imah.unul',
    triggerExample: 'untuk array.dinamis\ntakdir.soft harta = {"emas": 100}\ntakdir.soft daftar_kunci = ku(harta)',
    compilerMessage: "KIAMAT SINTAKSIS: Sihir Array Tertidur! Gunakan 'untuk array.statis'.",
    smartHint:
      'Hukum Non-Dualisme Array menetapkan ko() (konten/nilai) dikawal oleh untuk array.dinamis, sedangkan ku() (kunci/keys maupun array arena) dikawal oleh untuk array.statis. Aktifkan kedua pragma jika memakai keduanya.',
    solutionCode: 'untuk array.dinamis\nuntuk array.statis\ntakdir.soft daftar_kunci = ku(harta)',
  },
  {
    code: 'NONDUAL-BUKAN-14',
    title: 'Negasi Operator bukan terhadap Wujud Kosong (Three-Valued Logic)',
    origin: 'src/core_c/enki_interpreter.c (AST_OPERASI_BUKAN)',
    triggerExample: 'takdir.soft daftar_ku = hampa\njika bukan daftar_ku maka\n    ketik("Kosong")\nputus',
    compilerMessage: 'KIAMAT SINTAKSIS: Pelanggaran Non-Dualitas pada ENKI_KOSONG!',
    smartHint:
      'UNUL menolak implicit type coercion yang menyamakan hampa (ketiadaan wujud) dengan 0 (False) demi mencegah bug tingkat kernel. Gunakan perbandingan eksplisit daftar_ku == hampa atau fungsi pelacak ku(db, "kunci").',
    solutionCode: 'jika daftar_ku == hampa maka\n    ketik("Dimensi belum tercipta")\nputus',
  },
];

export const UNUL_DOC_PAGES: DocPage[] = [
  {
    slug: 'pendahuluan',
    title: 'Pengenalan UNUL & Enki Engine',
    group: 'Mulai Cepat',
    description:
      'Arsitektur bahasa pemrograman UNUL dari repositori wisatamasalalu/unul: transisi dari Python legacy ke Enki Engine berbasis C murni dengan UI OTIM/SNUL dan database Imah.',
    keywords: ['unul', 'enki', 'pengenalan', 'arsitektur', 'bahasa', 'wisatamasalalu', 'c', 'linuxdnc'],
    readingMinutes: 4,
    sourceFiles: ['src/cli/main.c', 'src/cli/Makefile', 'src/core/enki_memory.h', 'src/core/enki_object.h'],
    lead: 'UNUL adalah bahasa pemrograman beridiom bahasa Indonesia yang ditenagai oleh Enki Engine — sebuah interpreter, pengelola memori dual-mode, renderer TUI/GUI, dan sistem database native yang dikompilasi langsung ke biner C.',
    sections: [
      {
        id: 'mengapa-unul',
        heading: 'Filosofi & Latar Belakang',
        paragraphs: [
          'Dikembangkan oleh @wisatamasalalu, UNUL berangkat dari prototipe interpreter Python (unul-legacy) lalu ditulis ulang sepenuhnya dalam bahasa C (src/core_c, src/core, src/otim, src/snul, src/gui) untuk mengejar kecepatan eksekusi native, kontrol memori deterministik, dan kemampuan membangun aplikasi desktop maupun terminal tanpa dependensi runtime berat.',
          'Ciri khas terbesar UNUL adalah sistem diagnostik Kiamat Presisi: alih-alih melempar pesan error kriptik, lexer, parser, dan interpreter C-nya secara otomatis mencetak panduan perbaikan kontekstual (PANDUAN CERDAS) lengkap dengan saran typo variabel dan mencatat setiap kejadian ke dalam berkas unul.diary.',
        ],
        callout: {
          variant: 'info',
          title: 'Sumber Kebenaran Dokumentasi',
          body: 'Seluruh sintaksis, nama fungsi bawaan, pesan Kiamat, dan flag kompilasi pada portal dokumentasi ini diekstrak langsung dari kode sumber C aktual di repositori github.com/wisatamasalalu/unul.',
        },
      },
      {
        id: 'ekosistem-berkas',
        heading: 'Peta 12 Ekstensi Ekosistem UNUL & Enki_Studio',
        paragraphs: [
          'UNUL dirancang sebagai bahasa penopang utama dalam Trilogi Suci Enki_Studio (UNUL + sistem berkas DUFS/QFS/LELA + sistem operasi LinuxDNC). Ekosistem ini memisahkan kode sumber, pustaka, kemasan distribusi, antarmuka, gaya visual, basis data, kebijakan sistem, dan rahasia ke dalam dua belas format berkas yang saling terintegrasi:',
        ],
        table: {
          headers: ['Ekstensi', 'Kepanjangan / Makna', 'Peran & Perintah Utama'],
          rows: [
            ['.unul', 'Unified Native Universal Language', 'Kitab skrip utama yang dieksekusi via unul ayo main.unul'],
            ['.unll', 'UNUL Library', 'Modul pustaka reusable yang dimuat via sowan "modul.unll"'],
            ['.sabu', 'Sustainable Application Build by Unul', 'Bundel aplikasi mandiri (menyatukan .unul, .otim, .snul, .imah & aset)'],
            ['.kk', 'Kantong Kempes / Komprez Kempes', 'Arsip terkompresi split-archive (.kk katalog induk + .kk1, .kk2 Zero-Extraction Run)'],
            ['.sabu.kk', 'Sabu Komprez Kempes', 'Paket installer aplikasi terkompresi untuk manajer paket sistem GAS'],
            ['.otim', 'Open Text Integrated Markup', 'Rangka antarmuka UI (#!datang ... pergi!#) untuk TUI & Raylib GUI'],
            ['.snul', 'Style Native Universal Language', 'Busana stylesheet (@selector, warna_latar, :hover) untuk OTIM'],
            ['.imah', 'Imah Database (Griya Urantia)', 'Basis data objek bersarang 9-tingkat via ekspor/impor, huni/seru, tanam_imah'],
            ['.choe', 'Crypto Hard Own Encryption', 'Brankas berkas terenkripsi biner penuh via enkripsi_berkas()'],
            ['.anu', 'Advanced Narrated Unit', 'Konfigurasi rahasia & MODE_DEBUG via butuh .anu + tarik_rahasia()'],
            ['.enlil', 'Enforcement Number Literature Interface Line', 'Registri sistem & penegak kebijakan keamanan OS LinuxDNC'],
            ['unul.diary', 'Kotak Hitam Jejak Memori', 'Log kronik Kiamat, saran cerdas, & Stack Trace (saat MODE_DEBUG=1)'],
          ],
        },
      },
      {
        id: 'program-pertama',
        heading: 'Program Pertama Anda',
        paragraphs: [
          'Setiap kitab UNUL umumnya dibuka dengan kata kunci datang dan ditutup dengan pergi. Komentar satu baris menggunakan awalan ^^.',
        ],
        codeTabs: [
          {
            label: 'halo.unul',
            language: 'unul',
            filename: 'halo.unul',
            code: `datang
^^ Program pertama di Enki Engine
takdir.hard PEMBUAT = "wisatamasalalu"
takdir.soft sapaan = "selamat datang di unul"

ketik("Arsitek: " + PEMBUAT)
sapaan |> huruf_besar() |> ketik()
pergi`,
          },
          {
            label: 'Terminal',
            language: 'bash',
            code: `# Jalankan skrip menggunakan biner native C
./bin/unul ayo halo.unul

# Atau masuk ke mode REPL interaktif
./bin/unul`,
          },
        ],
      },
    ],
  },
  {
    slug: 'ekosistem-linuxdnc',
    title: 'Trilogi Suci: Enki Studio, LinuxDNC & DESI UI',
    group: 'Mulai Cepat',
    description:
      'Cetak biru arsitektur ekosistem induk di balik UNUL: sistem operasi LinuxDNC (4 varian ISO, LXC multi-distro, Waydroid, Proton), lapisan antarmuka modular DESI UI, manajer paket GAS vs IDA, serta kemasan .sabu dan .kk.',
    keywords: [
      'trilogi suci',
      'enki studio',
      'linuxdnc',
      'desi ui',
      'gas',
      'ida',
      'oke',
      'paradise',
      'sabu',
      'kantong kempes',
      'kk',
      'lxc',
      'waydroid',
    ],
    readingMinutes: 7,
    sourceFiles: ['src/cli/main.c', 'src/core_c/enki_os.c', 'docs/architecture.md'],
    lead: 'UNUL tidak diciptakan berdiri sendiri sebagai bahasa eksperimental, melainkan sebagai pilar penopang dalam Trilogi Suci Enki_Studio yang menyatukan Bahasa Pemrograman (UNUL), Sistem Berkas (DUFS/QFS/LELA), dan Sistem Operasi (LinuxDNC).',
    sections: [
      {
        id: 'kamus-trilogi-suci',
        heading: 'Kamus Besar Ekosistem Induk Enki_Studio',
        paragraphs: [
          'Arsitektur Enki_Studio membagi tanggung jawab sistem operasi modern menjadi sembilan komponen terpadu berakronim presisi—mulai dari kernel, sistem berkas, lapisan desktop modular, hingga pemisahan tegas antara manajer paket tingkat sistem dan aplikasi ruang pengguna:',
        ],
        table: {
          headers: ['Komponen', 'Kepanjangan Resmi', 'Peran Arsitektural'],
          rows: [
            ['UNUL', 'Unified Native Universal Language', 'Bahasa pemrograman omnidisiplin penyatu scripting UI tingkat tinggi & pemrograman sistem C/LLVM'],
            ['Enki', 'Everything Needs Know It', 'Mesin runtime C, pengelola memori dual-mode, SDK, dan laboratorium kompilasi'],
            ['LinuxDNC', 'Linux Dedicated Nightly Comprehensive', 'Sistem operasi induk berbasis kernel Linux dengan kontainerisasi lintas ekosistem'],
            ['DUFS / QFS / LELA', 'DNC Unified / Quantified / Long Encryption FS', 'Keluarga sistem berkas kustom 4096-byte block dengan CoW, deduplikasi & 12-passphrase'],
            ['DESI UI', 'Dynamic Endless Style Interface', 'Desktop Environment modular berbasis Wayland compositor yang dapat dilepas-pasang'],
            ['GAS', 'Global Application System', 'Manajer paket sistem tingkat root untuk kernel, driver, & pustaka inti (oke gas install ...)'],
            ['IDA', 'Install Direct Application', 'Manajer aplikasi pengguna terisolasi di ~/.ida/ tanpa akses root (ida get vscodium)'],
            ['OKE', 'Alias Superuser Ramah', 'Pengganti perintah sudo untuk eksekusi administratif terukur di terminal LinuxDNC'],
            ['PARADISE', 'Mode Otoritas Tertinggi', 'Pengganti sudo su untuk sesi root penuh dengan prompt paradise@linuxdnc:#'],
          ],
        },
        callout: {
          variant: 'info',
          title: 'Pemisahan GAS vs IDA (Stabilitas Anti-Brick)',
          body: 'Dengan memisahkan GAS (fondasi OS yang wajib dikawal perintah oke atau sesi paradise) dari IDA (aplikasi harian portabel di ruang pengguna ~/.ida/ layaknya Flatpak/AppImage), kerusakan pada aplikasi grafis pihak ketiga tidak pernah dapat merusak sistem inti LinuxDNC.',
        },
      },
      {
        id: 'empat-varian-iso-linuxdnc',
        heading: '4 Varian ISO LinuxDNC & Jembatan Lintas OS',
        paragraphs: [
          'LinuxDNC dirancang di atas basis barebones (Arch Linux / Debian minimal) yang mematuhi standar FHS (Filesystem Hierarchy Standard) agar kompatibilitas kontainer terjaga 100%, sambil menyediakan empat profil instalasi serta tiga mode penyimpanan (Live Boot RAM, Persistent Install, dan LUKS + OverlayFS Hybrid Encrypted Install):',
        ],
        bullets: [
          'ISO Minimal: Setara Arch/Ubuntu Server tanpa antarmuka grafis bawaan; dilengkapi pemandu TUI berbasis UNUL dan siap dipasangi antarmuka kapan saja lewat perintah oke gas -i ui (otomatis memasang DESI UI bila argumen dikosongkan).',
          'ISO Desktop (Bebas Google): Lingkungan desktop penuh DESI UI di atas Wayland compositor untuk privasi murni.',
          'ISO Desktop + GApps: Menyertakan integrasi klien produktivitas serta sinkronisasi penyimpanan awan terjadwal tingkat sistem berkas.',
          'ISO Development: Paket komplit perkakas rekayasa perangkat lunak, audit keamanan, kompilator C/LLVM, dan UNCLE IDE.',
          'Subsistem Lintas Ekosistem: Kontainer LXC/Distrobox untuk menjalankan paket Kali, Ubuntu, dan RHEL berdampingan; Waydroid (modul kernel binder & ashmem) untuk memasang .apk Android secara native; Proton/Wine untuk aplikasi .exe Windows; serta lapisan penerjemah syscall POSIX/Darling.',
        ],
      },
      {
        id: 'alkimia-kemasan-sabu-kk',
        heading: 'Alkimia Kemasan: .sabu, Kantong Kempes (.kk) & Zero-Extraction Run',
        paragraphs: [
          'Untuk mendistribusikan aplikasi yang dibangun dengan .unul, .otim, .snul, dan .imah tanpa membebani pengguna dengan ratusan berkas lepas, UNUL memperkenalkan pasangan format kemasan .sabu dan .kk yang dirakit melalui perintah unul masak:',
        ],
        bullets: [
          '.sabu (Sustainable Application Build by Unul): Menggabungkan seluruh skrip .unul, pustaka .unll, antarmuka .otim/.snul, database awal .imah, dan aset biner ke dalam satu bongkahan terstruktur (setara arsip .tar aplikasi mandiri).',
          '.kk (Kantong Kempes / Komprez Kempes): Memampatkan bundel menggunakan skema katalog induk (.kk berukuran kilobyte yang menyimpan peta offset byte) dan pecahan data mentah (.kk1, .kk2 untuk aplikasi berukuran besar).',
          'Zero-Extraction Run: Saat aplikasi dijalankan, Enki Engine cukup membaca katalog induk .kk untuk mengetahui offset byte aset (misalnya logo.png berada di .kk2 byte ke-4096) dan langsung melompat membaca byte tersebut di memori tanpa perlu mengekstrak seluruh arsip ke disk.',
        ],
        codeTabs: [
          {
            label: 'Terminal LinuxDNC',
            language: 'bash',
            code: `# Memasang antarmuka modular DESI UI melalui manajer sistem GAS
oke gas -i ui

# Memasang aplikasi ruang pengguna terisolasi tanpa akses root via IDA
ida get unul-studio

# Membungkus proyek UNUL menjadi paket .sabu dan arsip terkompresi .sabu.kk
unul masak proyek_todo/ -o todo_urantia.sabu.kk`,
          },
        ],
      },
    ],
  },
  {
    slug: 'instalasi-cli',
    title: 'Instalasi, Kompilasi GCC & CLI',
    group: 'Mulai Cepat',
    description:
      'Cara mengompilasi biner native bin/unul dari source C dengan Makefile, dependensi sistem (readline, libcurl, raylib), serta seluruh sub-perintah CLI (ayo, ingat, lupa, REPL).',
    keywords: ['instalasi', 'gcc', 'makefile', 'cli', 'ayo', 'ingat', 'lupa', 'repl', 'raylib', 'libcurl'],
    readingMinutes: 5,
    sourceFiles: ['src/cli/Makefile', 'src/cli/main.c', 'install-legacy.sh'],
    lead: 'Repositori UNUL menyertakan biner Linux siap pakai di bin/unul sekaligus Makefile lengkap untuk mengompilasi ulang seluruh 19 modul C Enki Engine di mesin Anda.',
    sections: [
      {
        id: 'kompilasi-dari-sumber',
        heading: 'Kompilasi Enki Engine dari Kode Sumber C',
        paragraphs: [
          'Mesin C UNUL menautkan lima pustaka sistem standar Linux: -lm (matematika), -lreadline (riwayat REPL), -pthread (utas paralel), -lcurl (jaringan HTTP), dan -lraylib (antarmuka GUI desktop).',
        ],
        codeTabs: [
          {
            label: 'Ubuntu / Debian',
            language: 'bash',
            code: `# 1. Pasang dependensi kompilasi C
sudo apt update
sudo apt install -y build-essential libreadline-dev libcurl4-openssl-dev libraylib-dev

# 2. Kloning repositori UNUL
git clone https://github.com/wisatamasalalu/unul.git
cd unul/src/cli

# 3. Bangun biner ../../bin/unul
make build

# 4. Uji jalankan dari root repo
cd ../..
./bin/unul ayo example/kalkulator/main.unul`,
          },
          {
            label: 'src/cli/Makefile',
            language: 'makefile',
            filename: 'src/cli/Makefile',
            code: `CC = gcc
CFLAGS = -Wall -Wextra -g
TARGET = ../../bin/unul
LIBS = -lm -lreadline -pthread -lcurl -lraylib

build:
\t$(CC) $(CFLAGS) $(SRCS) -o $(TARGET) $(LIBS)

clean:
\trm -f $(TARGET)`,
          },
          {
            label: 'Legacy Python',
            language: 'bash',
            code: `# Jika ingin menjalankan versi Python lama (unul-legacy)
chmod +x install-legacy.sh
./install-legacy.sh
source ~/.bashrc
unul-legacy ayo tests/main.unul`,
          },
        ],
      },
      {
        id: 'perintah-cli',
        heading: 'Daftar Perintah CLI & Sistem Kenangan',
        paragraphs: [
          'Selain mengeksekusi berkas skrip, CLI UNUL memiliki fitur unik bernama Kenangan (.ingatan-unul): berkas .unll atau data teks yang didaftarkan melalui perintah ingat akan otomatis disuntikkan ke RAM Enki setiap kali program atau REPL dimulai.',
        ],
        table: {
          headers: ['Perintah', 'Fungsi', 'Catatan Perilaku'],
          rows: [
            ['unul ayo <berkas.unul>', 'Menjalankan skrip utama (alias desain: bangkit, wujud)', 'Memuat .anu dan .ingatan-unul terlebih dahulu'],
            ['unul <berkas.unul>', 'Pintasan eksekusi langsung', 'Ekuivalen dengan unul ayo <berkas.unul>'],
            ['unul', 'Membuka REPL interaktif (unul>)', 'Keluar dengan: pergi, exit, keluar, out, atau quit'],
            ['unul ingat <berkas>', 'Menyimpan berkas ke .ingatan-unul (alias: rindu)', '.unll dieksekusi; berkas lain disuntik jadi variabel RAM'],
            ['unul ingat list', 'Melihat daftar kenangan aktif', 'Menampilkan seluruh jalur dalam .ingatan-unul'],
            ['unul lupa <berkas>', 'Menghapus satu berkas kenangan (alias: lepas)', 'Menghapus entri dari .ingatan-unul'],
            ['unul lupa semua', 'Amnesia total (alias: lepas semua)', 'Menghapus berkas .ingatan-unul sepenuhnya'],
            ['unul -v / unul -h', ' Informasi versi & manual bantuan CLI (tanya)', 'Menampilkan panduan ringkas filosofi Enki Studio'],
          ],
        },
        callout: {
          variant: 'tip',
          title: 'Urutan Booting 4-Tahap Trinitas Enki & Suntikan Kenangan',
          body: 'Setiap kali CLI dipanggil, main.c menjalankan 4 langkah berurutan: (1) Identifikasi perintah (ayo/ingat/lupa), (2) Pemuatan .ingatan-unul di urutan paling atas (mengubah nama seperti catatan.txt menjadi variabel RAM catatan_txt via buat_nama_variabel()), (3) Pemuatan rahasia .anu, lalu (4) Eksekusi Trinitas Enki (Lexer -> Parser -> Interpreter).',
        },
      },
    ],
  },
  {
    slug: 'sintaksis-dasar',
    title: 'Sintaksis Dasar, Takdir & Tipe Data',
    group: 'Inti Bahasa',
    description:
      'Aturan komentar ^^, struktur datang/pergi, perbedaan takdir.soft dan takdir.hard, serta 7 tipe internal EnkiObject di level C.',
    keywords: ['sintaksis', 'takdir.soft', 'takdir.hard', 'hampa', 'datang', 'pergi', 'komentar', 'tipe data', 'objek'],
    readingMinutes: 5,
    sourceFiles: ['src/core_c/enki_lexer.c', 'src/core/enki_object.h'],
    lead: 'UNUL menggabungkan keterbacaan bahasa Indonesia alami dengan sistem tipe dinamis yang dipetakan langsung ke struktur gabungan (tagged union) EnkiObject dalam C.',
    sections: [
      {
        id: 'struktur-komentar',
        heading: 'Batas Program & Komentar',
        paragraphs: [
          'Komentar satu baris pada lexer C Enki (enki_lexer.c) menggunakan tanda ganda ^^ hingga akhir baris. Kata kunci datang menandai dimulainya kitab, sedangkan pergi langsung menghentikan eksekusi program sehingga baris sesudahnya tidak pernah dijalankan.',
        ],
        codeTabs: [
          {
            label: 'struktur.unul',
            language: 'unul',
            code: `datang
^^ Baris ini diabaikan oleh Character Stepper enki_lexer.c
ketik("Baris aktif dijalankan")
pergi
ketik("Baris ini tidak akan pernah tercetak!")`,
          },
        ],
      },
      {
        id: 'variabel-takdir',
        heading: 'Deklarasi Variabel: takdir.soft vs takdir.hard',
        paragraphs: [
          'UNUL membedakan secara tegas variabel yang boleh bermutasi (takdir.soft) dan konstanta abadi (takdir.hard). Upaya mengubah nilai variabel takdir.hard akan langsung memicu KIAMAT SINTAKSIS: Hukum Takdir Dilanggar!.',
        ],
        codeTabs: [
          {
            label: 'takdir.unul',
            language: 'unul',
            code: `datang
takdir.soft skor = 10
skor = skor + 5                 ^^ Sah: takdir.soft boleh berubah
ketik("Skor sekarang: " + skor)

takdir.hard NAMA_OS = "LinuxDNC"
^^ Baris berikut akan memicu Kiamat 'Hukum Takdir Dilanggar!':
^^ NAMA_OS = "Lainnya"
pergi`,
          },
        ],
      },
      {
        id: 'tipe-enki-object',
        heading: '7 Tipe Zat Dimensi (TipeEnki)',
        paragraphs: [
          'Setiap nilai yang hidup di RAM Enki dibungkus dalam struct EnkiObject (src/core/enki_object.h) dengan tujuh kemungkinan identitas tipe:',
        ],
        table: {
          headers: ['Enum C', 'Literal / Pembuat di UNUL', 'Keterangan Teknis'],
          rows: [
            ['ENKI_ANGKA', '42, 3.14, -7', 'Presisi ganda (double) IEEE-754'],
            ['ENKI_TEKS', '"Halo", \'UNUL\'', 'String dengan dukungan escape character (\\n, \\t, \\")'],
            ['ENKI_ARRAY', '["Air", "Api"] / ko() / ku()', 'Indeks dimulai dari 1 (1-indexed: data[1])'],
            ['ENKI_OBJEK', '{ "nama": "Enki", "energi": 9999 }', 'Kamus key-value dengan akses titik (dewa.nama) atau kurung siku (dewa["nama"])'],
            ['ENKI_BLOB', 'baca_biner("logo.png")', 'Buffer unsigned char* + ukuran byte untuk file biner'],
            ['ENKI_KOSONG', 'hampa, kosong, NULL', 'Representasi ketiadaan nilai (null)'],
            ['ENKI_PORTAL', 'buka_portal()', 'Antrian pesan thread-safe dengan Mutex & CondVar OS'],
          ],
        },
        callout: {
          variant: 'warning',
          title: 'Perhatian: Array di UNUL Berbasis Indeks 1',
          body: 'Berbeda dari C atau JavaScript, elemen pertama pada Array UNUL diakses dengan indeks 1 (contoh: kekuatan[1]). Mengakses indeks di luar batas atau menggunakan kunci string pada array akan memicu Indeks Array Cacat!.',
        },
      },
      {
        id: 'bedah-per-kata-dan-sisipan',
        heading: 'Pembedahan Sintaksis Per Kata, Sisipan Teks & Pembagian Bulat',
        paragraphs: [
          'Tata bahasa UNUL dirancang sebagai kalimat berantai prediktif (predictive guardrails) sehingga Lexer dan Recursive Descent Parser C tidak pernah mengalami ambiguitas tanpa perlu tanda titik koma (;) maupun kurung kurawal blok. Selain penggabungan string dengan +, UNUL mendukung sisipan teks langsung "{variabel}" serta pembagian bulat // di samping pembagian presisi ganda /.',
        ],
        table: {
          headers: ['Rangkaian Kata Kunci', 'Padanan Umum', 'Peran Guardrail pada Parser C'],
          rows: [
            ['takdir .soft / .hard', 'let / const (#define)', 'takdir menyiapkan kavling RAM; akhiran .soft membuka izin mutasi & balikan, sedangkan .hard menyegel kavling secara permanen'],
            ['untuk array.dinamis / .statis', 'Pragma GC Heap vs Arena', 'Kata untuk memberi instruksi langsung ke pengelola memori C sebelum baris logika dieksekusi'],
            ['effort X kali maka ... putus', 'for i in range(X)', 'effort memulai siklus, kali mengunci batas ekspresi hitungan, maka membuka blok AST, putus menutup ruang lingkup'],
            ['ciptakan fungsi X() maka ... putus', 'def / function', 'ciptakan mengalokasikan entitas baru, fungsi menegaskan simpul eksekusi (bukan variabel biasa) hingga ditutup putus'],
            ['"Halo {nama}" & a // b', 'Template literal & floor div', 'Menyisipkan nilai ekspresi langsung di dalam teks dan membulatkan hasil pembagian ke bawah'],
          ],
        },
        codeTabs: [
          {
            label: 'sisipan_dan_matematika.unul',
            language: 'unul',
            code: `datang
takdir.soft arsitek = "Nabhan"
takdir.soft total_blok = 17
takdir.soft halaman = total_blok // 5   ^^ Pembagian bulat (hasil: 3)

ketik("Halo {arsitek}, halaman penuh: {halaman}")
pergi`,
          },
        ],
      },
    ],
  },
  {
    slug: 'aliran-kontrol',
    title: 'Aliran Kontrol: Hukum Karma & Siklus',
    group: 'Inti Bahasa',
    description:
      'Percabangan jika/kecuali/lain/putus, ekspresi ternari sebaris, cocokkan/kasus, perulangan siklus selama, effort N kali, jadwal cron, serta kontrol henti dan terus.',
    keywords: ['jika', 'kecuali', 'maka', 'lain', 'putus', 'cocokkan', 'kasus', 'siklus', 'effort', 'jadwal', 'henti', 'terus', 'logika'],
    readingMinutes: 6,
    sourceFiles: ['src/core_c/enki_parser.c', 'src/core_c/enki_lexer.c', 'tests/c/tes_cocok.unul'],
    lead: 'Semua blok aliran kontrol di UNUL mengikuti tata bahasa seragam: gerbang pembuka maka dan gerbang penutup putus — tanpa kurung kurawal untuk blok pernyataan.',
    sections: [
      {
        id: 'percabangan-karma',
        heading: 'Percabangan (Hukum Karma) & Operator Logika',
        paragraphs: [
          'Gunakan jika ... maka, cabang tambahan kecuali ... maka (else-if), cabang bawaan lain maka, dan akhiri dengan putus. Operator logika memakai kata kunci dan, atau, serta bukan.',
        ],
        codeTabs: [
          {
            label: 'percabangan.unul',
            language: 'unul',
            code: `datang
takdir.soft nilai = 85
takdir.soft hadir = 1

jika nilai >= 80 dan hadir == 1 maka
    ketik("Lulus dengan predikat A")
kecuali nilai >= 65 maka
    ketik("Lulus standar")
lain maka
    ketik("Perlu mengulang")
putus

^^ Ternari sebaris (wajib memiliki 'maka' dan 'lain')
takdir.soft status = nilai >= 75 maka "Aman" lain "Waspada"
ketik(status)
pergi`,
          },
        ],
      },
      {
        id: 'cocokkan-kasus',
        heading: 'Pencocokan Pola (cocokkan / kasus)',
        paragraphs: [
          'Pernyataan cocokkan berfungsi layaknya switch-case. Setiap cabang kasus ... maka maupun cabang lain maka wajib ditutup dengan putus, demikian pula blok induk cocokkan.',
        ],
        codeTabs: [
          {
            label: 'tes_cocok.unul',
            language: 'unul',
            filename: 'tests/c/tes_cocok.unul',
            code: `datang
takdir.soft nama = tanya("Masukkan wujud dewa: ")

cocokkan nama maka
    kasus "Enki" maka
        ketik("Dewa Kebijaksanaan Sumeria")
    putus
    kasus "Enlil" maka
        ketik("Dewa Badai Sumeria")
    putus
    lain maka
        ketik("Dewa asing tidak dikenali!")
    putus
putus
pergi`,
          },
        ],
      },
      {
        id: 'siklus-effort-jadwal',
        heading: 'Perulangan: siklus selama, effort & jadwal',
        paragraphs: [
          'UNUL menyediakan tiga mekanisme iterasi native: siklus selama (while-loop), effort N kali (counted loop), dan jadwal (penjadwal berkala berbasis waktu). Gunakan henti untuk break dan terus untuk continue.',
        ],
        codeTabs: [
          {
            label: 'siklus.unul',
            language: 'unul',
            code: `datang
^^ 1. Siklus berbasis kondisi (while)
takdir.soft hitung = 1
siklus selama hitung <= 5 maka
    jika hitung == 3 maka
        hitung = hitung + 1
        terus   ^^ Lewati iterasi 3
    putus
    ketik("Iterasi ke-" + hitung)
    hitung = hitung + 1
putus

^^ 2. Siklus hitung pasti (effort ... kali)
effort 3 kali maka
    ketik("Denyut Enki Engine")
putus

^^ 3. Jadwal berkala (scheduler)
jadwal "1s" maka
    ketik("Tugas periodik berjalan")
    henti
putus
pergi`,
          },
        ],
      },
    ],
  },
  {
    slug: 'fungsi-pipa',
    title: 'Fungsi, Panah (=>) & Pipa Aliran (|>)',
    group: 'Inti Bahasa',
    description:
      'Cara mendefinisikan fungsi dengan ciptakan fungsi dan pulang, fungsi anonim panah (=>), serta gaya pemrograman fungsional menggunakan operator pipa aliran (|>).',
    keywords: ['fungsi', 'ciptakan', 'pulang', 'panah', '=>', 'pipa', '|>', 'pipeline'],
    readingMinutes: 4,
    sourceFiles: ['src/core_c/enki_parser.c', 'tests/c/tes_pipa.unul', 'example/todo-gui/app.unul'],
    lead: 'Fungsi di UNUL memiliki ruang lingkup lokal (Mini RAM Enki) tersendiri yang mewarisi konfigurasi pragma memori dari induknya, serta terintegrasi mulus dengan operator pipa aliran |>.',
    sections: [
      {
        id: 'ciptakan-fungsi',
        heading: 'Mendeklarasikan & Memanggil Fungsi',
        paragraphs: [
          'Gunakan frasa ciptakan fungsi nama(param1, param2) maka ... putus dan kembalikan hasil dengan kata kunci pulang.',
        ],
        codeTabs: [
          {
            label: 'fungsi.unul',
            language: 'unul',
            code: `datang
ciptakan fungsi hitung_luas(panjang_sisi, lebar_sisi) maka
    takdir.soft hasil = panjang_sisi * lebar_sisi
    pulang hasil
putus

takdir.soft luas = hitung_luas(12, 8)
ketik("Luas bidang: " + luas)
pergi`,
          },
        ],
      },
      {
        id: 'pipa-aliran',
        heading: 'Operator Pipa Aliran (|>) & Fungsi Panah Anonim (=>)',
        paragraphs: [
          'Operator pipa |> mengalirkan keluaran ekspresi di sisi kiri menjadi argumen pertama fungsi di sisi kanan—termasuk fungsi I/O dan penyimpanan berkas seperti tulis() maupun huni(). Untuk ekspresi transformasi ringkas satu baris, UNUL menyediakan fungsi panah anonim (x) => ekspresi yang secara otomatis dibungkus menjadi simpul AST_FUNGSI_PANAH dengan instruksi pulang implisit di RAM Enki.',
        ],
        codeTabs: [
          {
            label: 'tes_pipa.unul',
            language: 'unul',
            filename: 'tests/c/tes_pipa.unul',
            code: `datang
^^ Mengalirkan input pengguna -> huruf besar -> cetak atau simpan ke berkas
dengar() |> huruf_besar() |> ketik()

^^ Rantai transformasi teks beruntun
"Arsitek UNUL" |> udang() |> huruf_besar() |> ketik()
pergi`,
          },
          {
            label: 'fungsi_panah.unul',
            language: 'unul',
            code: `datang
^^ Deklarasi fungsi panah anonim (otomatis me-return hasil ekspresi kanan)
takdir.soft kali_dua = (x) => x * 2
takdir.soft luas_kotak = (p, l) => p * l

ketik("Hasil kali_dua(50): " + kali_dua(50))
ketik("Luas 12x8: " + luas_kotak(12, 8))
pergi`,
          },
        ],
      },
    ],
  },
  {
    slug: 'non-dualitas-kosong',
    title: 'Filosofi Non-Dualitas: hampa, ko/ku & Mesin Waktu balikan',
    group: 'Inti Bahasa',
    description:
      'Logika tiga nilai (Three-Valued Logic) yang memisahkan ENKI_KOSONG (hampa) dari False (0), ekstraksi kunci vs nilai objek dengan ku()/ko(), destructuring, serta mesin waktu undo balikan.',
    keywords: [
      'non-dualitas',
      'hampa',
      'kosong',
      'three-valued logic',
      'ko',
      'ku',
      'balikan',
      'pasrah',
      'takdir.alamat',
      'isinya',
      'destructuring',
    ],
    readingMinutes: 6,
    sourceFiles: ['src/core/enki_object.h', 'src/core_c/enki_interpreter.c', 'src/core/array/ko.c', 'src/core/array/ku.c'],
    lead: 'Sebagai bahasa yang menjembatani antarmuka aplikasi tingkat tinggi dan driver kernel tingkat rendah, UNUL menerapkan prinsip Non-Dualitas: menolak pemaksaan tipe diam-diam (implicit type coercion) terhadap nilai kosong dan menyandingkan pasangan operasi kembar ko()/ku() serta mesin waktu memori balikan.',
    sections: [
      {
        id: 'kesucian-enki-kosong',
        heading: 'Logika Tiga Nilai: Mengapa hampa Tidak Sama dengan Nol (0)',
        paragraphs: [
          'Banyak bahasa scripting menyamakan nilai NULL dengan 0 (False). Di dalam driver sistem berkas atau kernel OS, menyamakan "pintu tidak terkunci (0)" dengan "pintu belum ada di alam semesta (ENKI_KOSONG / hampa)" merupakan celah fatal pemicu Kernel Panic. Oleh karena itu, Enki Engine menjaga ENKI_KOSONG tetap netral dan menolak negasi langsung seperti bukan daftar_ku apabila daftar_ku masih bernilai hampa.',
          'Saat berhadapan dengan data dari database .imah atau jaringan yang mungkin belum berwujud, gunakan salah satu dari tiga SOP resmi UNUL berikut:',
        ],
        bullets: [
          '1. Perbandingan Eksplisit dengan hampa: Periksa langsung jika variabel == hampa maka ... putus sebelum mengakses properti di dalamnya.',
          '2. Pelacak Eksistensi Kunci ku(objek, "kunci"): Mengembalikan nilai biner tegas (1 jika ada, 0 jika tiada) sebagai jembatan sah dari Non-Dualitas ke Dualitas logika.',
          '3. Perisai Hukum Tabu (coba ... tabu ... pasrah): Biarkan operasi berjalan secara optimis dan tangkap anomali dimensi kosong di blok tabu tanpa menghentikan proses utama.',
        ],
        codeTabs: [
          {
            label: 'sop_non_dualitas.unul',
            language: 'unul',
            code: `datang
untuk array.dinamis
untuk array.statis

takdir.soft daftar_ku = tarik_imah("database.imah", "pengguna.baru")

^^ SOP 1: Perbandingan eksplisit terhadap wujud 'hampa'
jika daftar_ku == hampa maka
    ketik("Dimensi kosong — menginisialisasi array baru...")
    daftar_ku = ko(" Tugas Pertama ")
putus

^^ SOP 2: Mengekstrak daftar kunci (ku) vs daftar nilai (ko) dari Objek
takdir.soft harta = {"emas": 100, "perak": 50}
ketik("Kunci objek : " + ku(harta))   ^^ [emas, perak] (wajib untuk array.statis)
ketik("Nilai objek : " + ko(harta))   ^^ [100, 50]     (wajib untuk array.dinamis)
pergi`,
          },
        ],
        callout: {
          variant: 'warning',
          title: 'Ingat Saklar Ganda untuk ku() dan ko() pada Objek',
          body: 'Memanggil ku(objek) tanpa mendeklarasikan pragma untuk array.statis akan tetap memicu Kiamat Sihir Array Tertidur!, meskipun skrip Anda sudah menyalakan untuk array.dinamis.',
        },
      },
      {
        id: 'mesin-waktu-balikan-dan-alamat',
        heading: 'Mesin Waktu balikan, Destructuring & Ruang Alamat (.ku)',
        paragraphs: [
          'Variabel takdir.soft mendukung perintah balikan untuk memutar kembali nilainya ke keadaan sebelum mutasi terakhir (deep-copy state undo tanpa kebocoran referensi pointer). Selain itu, UNUL menyediakan pembedahan koleksi (destructuring), penghapusan kavling manual pasrah(variabel), serta konsep penunjuk alamat RAM takdir.alamat dan dereference isinya untuk pemrograman tingkat kernel.',
        ],
        codeTabs: [
          {
            label: 'balikan_dan_memori.unul',
            language: 'unul',
            code: `datang
untuk array.dinamis

^^ 1. Mesin Waktu (Undo mutasi terakhir)
takdir.soft status_server = "Mati"
status_server = "Menyala"
balikan status_server
ketik("Status pulih ke masa lalu: " + status_server) ^^ Output: Mati

^^ 2. Pembedahan Array (Destructuring Assignment)
takdir.soft [senjata, zirah] = ["Keris Biner", "Perisai Enlil"]
ketik("Perlengkapan: {senjata} & {zirah}")

^^ 3. Pelepasan memori eksplisit dari RAM Enki
pasrah(zirah)
pergi`,
          },
          {
            label: 'pointer_statis.unul',
            language: 'unul',
            code: `datang
untuk array.statis

^^ Konsep Ruang Alamat & Dereference untuk modul sistem rendah (.ku)
takdir.soft register_suhu = 100
takdir.alamat penunjuk = register_suhu

ketik("Koordinat RAM : " + penunjuk)
ketik("Nilai ditunjuk: " + isinya penunjuk)
pergi`,
          },
        ],
      },
    ],
  },
  {
    slug: 'hukum-tabu',
    title: 'Hukum Tabu, Kiamat Hints & unul.diary',
    group: 'Inti Bahasa',
    description:
      'Penanganan galat dengan coba/tabu/tebus/pasrah serta katalog lengkap sistem diagnostik KIAMAT SINTAKSIS dan PANDUAN CERDAS langsung dari enki_parser.c dan enki_interpreter.c.',
    keywords: ['tabu', 'coba', 'tebus', 'pasrah', 'kiamat', 'hint', 'error', 'diary', 'enlil', 'typo'],
    readingMinutes: 7,
    sourceFiles: ['src/core_c/enki_interpreter.c', 'src/core_c/enki_parser.c', 'unul.diary', 'tests/c/tes_tabu.unul'],
    lead: 'Saat kode UNUL mengalami kesalahan sintaksis atau pelanggaran hukum runtime, Enki Engine tidak sekadar berhenti: ia mencetak lokasi baris/kolom bergaya GCC, menyertakan PANDUAN CERDAS, menyarankan perbaikan typo variabel, dan menulis arsipnya ke unul.diary.',
    showKiamatCatalog: true,
    sections: [
      {
        id: 'perisai-coba-tabu',
        heading: 'Menangkap Galat dengan Hukum Tabu (setjmp/longjmp & MODE_DEBUG)',
        paragraphs: [
          'Di tingkat mesin C, Hukum Tabu diimplementasikan menggunakan mekanisme lompatan non-lokal setjmp/longjmp sehingga ancaman fatal seperti pembagian nol (Hukum Enlil), gagal akses berkas, atau objek kosong dapat ditangkap sebelum meruntuhkan proses utama.',
          'Anda dapat menangkap teks alasan kegagalan ke dalam variabel menggunakan klausa tabu melanggar nama_error maka, menjalankan protokol pemulihan/akhir di blok tebus, dan menutup struktur dengan pasrah. Jika berkas .anu menyetel MODE_DEBUG=1, mesin secara otomatis menyertakan Jejak Memori (Stack Trace) lengkap ke dalam berkas .diary.',
        ],
        codeTabs: [
          {
            label: 'tes_tabu.unul',
            language: 'unul',
            filename: 'tests/c/tes_tabu.unul',
            code: `datang
ketik("=== MENGUJI PERISAI HUKUM TABU ===")

coba
    ketik("Memasuki zona berbahaya...")
    ketik(10 / 0)  ^^ Memicu Hukum Enlil (bagi nol)
    ketik("Ini tidak akan pernah tercetak!")
tabu
    ketik("Perisai Tabu aktif! OS berhasil diselamatkan dari kiamat.")
tebus
    ketik("Pembersihan sumber daya selalu dijalankan di blok tebus.")
pasrah

ketik("Program selesai dengan selamat!")
pergi`,
          },
          {
            label: 'unul.diary (Log Otomatis)',
            language: 'text',
            filename: 'unul.diary',
            code: `=== [WAKTU KIAMAT: 1775371483] ===
[<unul-cli>: Baris 1:1] KIAMAT SINTAKSIS: Pustaka 'pustaka.unul' DITOLAK!
   Saran: PERINGATAN DIMENSI:
Sesuai Hukum Dasar UNUL, perintah 'sowan' HANYA untuk pustaka (.unll).
Ekstensi '.unul' tidak diizinkan di jalur ini.
SOLUSI: Gunakan 'baca()' jika ingin mengambil data.
Contoh: takdir.soft data = baca("pustaka.unul")
====================================`,
          },
        ],
      },
      {
        id: 'katalog-kiamat',
        heading: 'Katalog Lengkap Kiamat Presisi & Panduan Cerdas',
        paragraphs: [
          'Berikut adalah delapan pemicu diagnostik paling penting yang tertanam langsung di fungsi pemicu_kiamat_presisi() dan kiamat_sintaksis() dalam kode C UNUL:',
        ],
      },
    ],
  },
  {
    slug: 'memori-array',
    title: 'Manajemen Memori Dual-Mode & Array',
    group: 'Sistem & Memori',
    description:
      'Kolam Arena Statis 5 MB (enki_memory.h) vs Heap Dinamis, pragma untuk array.statis dan untuk array.dinamis, serta fungsi array ko(), ku(), dan panjang().',
    keywords: ['memori', 'arena', 'statis', 'dinamis', 'array', 'ko', 'ku', 'panjang', 'enki_memory'],
    readingMinutes: 5,
    sourceFiles: ['src/core/enki_memory.h', 'src/core/enki_memory.c', 'src/core/array/ko.c', 'src/core/array/ku.c'],
    lead: 'Dewa Memori Enki (enki_memory.c) menggantikan seluruh malloc/realloc/free standar dengan pengelola memori dual-mode: Arena Statis 5 MB berlatensi nol dan Heap Dinamis fleksibel.',
    sections: [
      {
        id: 'kolam-memori-enki',
        heading: 'Arsitektur Kolam Memori 5 MB vs Heap Dinamis',
        paragraphs: [
          'Saat binary UNUL berjalan, inisialisasi_kolam_memori() menyiapkan arena statis sebesar UKURAN_KOLAM_STATIS = 5 * 1024 * 1024 byte (5 Megabyte) untuk aplikasi sistem tertanam atau perulangan padat tanpa fragmentasi heap. Sebaliknya, objek berukuran dinamis dapat dialokasikan dengan mode_dinamis = 1.',
        ],
        table: {
          headers: ['Mode Pragma', 'Fungsi Pembuat', 'Lokasi Alokasi C', 'Cocok Untuk'],
          rows: [
            ['untuk array.statis', 'ku(...)', 'Kolam Arena Statis 5 MB', 'Matriks tetap, buffer game TUI, sistem tertanam'],
            ['untuk array.dinamis', 'ko(...)', 'Heap OS via enki_alokasi(..., 1)', 'Daftar tumbuh dinamis, JSON/Imah, aplikasi GUI'],
          ],
        },
      },
      {
        id: 'contoh-array',
        heading: 'Mengaktifkan Pragma & Manipulasi Array',
        paragraphs: [
          'Memanggil ko() atau ku() sebelum mengaktifkan pragmanya akan memicu Kiamat Sihir Array Tertidur!. Anda dapat mengaktifkan kedua pragma sekaligus di awal program seperti pada contoh todo-gui.',
        ],
        codeTabs: [
          {
            label: 'array_dual.unul',
            language: 'unul',
            code: `datang
untuk array.statis
untuk array.dinamis

takdir.soft daftar = ko("Air", "Tanah", "Angin")
tambah_array(daftar, "Api")

ketik("Elemen pertama (indeks 1): " + daftar[1])
ketik("Total elemen: " + panjang(daftar))

takdir.soft koordinat = ku(10, 20, 30)
ketik("Koordinat Y: " + ambil_array(koordinat, 2))
pergi`,
          },
        ],
      },
    ],
  },
  {
    slug: 'bedah-mesin-c',
    title: 'Bedah Internal Mesin C: Lexer, Parser & EnkiRAM',
    group: 'Sistem & Memori',
    description:
      'Cara kerja internal Trinitas Enki di level C: pelacak spasial baris/kolom di enki_lexer.c, penjaga tata bahasa harapkan_token() di enki_parser.c, transformasi AST_FUNGSI_PANAH, dan polimorfisme panjang.c.',
    keywords: [
      'lexer',
      'parser',
      'ast',
      'enkiram',
      'harapkan_token',
      'ast_fungsi_panah',
      'panjang.c',
      'polimorfisme',
      'enki_alokasi',
      'core_c',
    ],
    readingMinutes: 7,
    sourceFiles: [
      'src/core_c/enki_lexer.c',
      'src/core_c/enki_parser.c',
      'src/core_c/enki_interpreter.c',
      'src/core/array/panjang.c',
      'src/core/enki_memory.c',
    ],
    lead: 'Menyelami bagian dalam jantung C Enki Engine (3.700+ baris kode sistem): bagaimana teks skrip .unul dipetakan menjadi token berkoordinat presisi, divalidasi oleh penjaga tata bahasa harapkan_token(), dan dieksekusi di atas EnkiRAM bebas malloc liar.',
    sections: [
      {
        id: 'spasial-lexer-dan-harapkan-token',
        heading: 'Pelacak Spasial Lexer & Penjaga harapkan_token() di Parser',
        paragraphs: [
          'Agar pesan Kiamat Sintaksis dapat mencetak lokasi setajam GCC ([namafile.unul: Baris 14:2] lengkap dengan panah penunjuk ^-- Bencana bermula di sini!), struct Token di enki_lexer.h dan ASTNode di enki_parser.h selalu meneruskan tripel metadata (baris, kolom, nama_file) sejak karakter pertama dipindai.',
          'Pada enki_parser.c, alih-alih melompati tanda kurung secara buta dengan maju(p), mesin menggunakan fungsi pemaksa Hukum Enlil harapkan_token(p, jenis_harapan, pesan_error) di empat titik strategis: (1) perintah ketik(), (2) pemanggilan fungsi bawaan/kustom di parse_nilai_dasar(), (3) daftar parameter deklarasi ciptakan fungsi, dan (4) ekspresi kurung matematika.',
        ],
        codeTabs: [
          {
            label: 'enki_parser.c (harapkan_token)',
            language: 'c',
            filename: 'src/core_c/enki_parser.c',
            code: `void harapkan_token(Parser* p, JenisToken jenis_harapan, const char* pesan_error) {
    Token t = token_sekarang(p);
    if (t.jenis == jenis_harapan) {
        maju(p);
    } else {
        char pesan_detail[512];
        snprintf(pesan_detail, sizeof(pesan_detail),
            "%s\\n(Mendapatkan '%s' alih-alih token yang sah)", pesan_error, t.isi);
        kiamat_sintaksis(p, "Hukum Tata Bahasa Dilanggar!", pesan_detail);
    }
}`,
          },
          {
            label: 'enki_interpreter.c (AST_FUNGSI_PANAH)',
            language: 'c',
            filename: 'src/core_c/enki_interpreter.c',
            code: `// Transformasi fungsi panah (x) => x * 2 menjadi entitas EnkiRAM
if (node->jenis == AST_FUNGSI_PANAH) {
    static int anon_counter = 0;
    char nama_anon[64];
    snprintf(nama_anon, sizeof(nama_anon), "<anonim_%d>", anon_counter++);

    // Suntikkan simpul AST_PULANG otomatis pada blok_maka bila belum ada
    if (!node->blok_maka) {
        ASTNode* pulang = buat_simpul_pulang_otomatis(node->kanan);
        pasang_blok_maka(node, pulang);
    }
    simpan_simpul_fungsi_ke_ram(ram, nama_anon, node);
}`,
          },
        ],
      },
      {
        id: 'polimorfisme-panjang-dan-gerbang-alokasi',
        heading: 'Polimorfisme Universal panjang() & Gerbang Tol enki_alokasi()',
        paragraphs: [
          'Di bahasa C murni, menghitung ukuran data memerlukan fungsi berbeda untuk setiap tipe (strlen untuk string, pembagian sizeof untuk array, ftell untuk berkas). Di UNUL, hitung_panjang_objek(EnkiObject* obj) pada src/core/array/panjang.c bertindak sebagai corong polimorfik tunggal: mengembalikan obj->panjang secara instan O(1) tanpa perulangan untuk ENKI_ARRAY, jumlah karakter untuk ENKI_TEKS, jumlah properti untuk ENKI_OBJEK, dan ukuran byte mentah untuk ENKI_BLOB.',
          'Seluruh penciptaan EnkiObject juga diharamkan memanggil malloc/realloc/free secara langsung; semuanya wajib melewati gerbang tol enki_alokasi(), enki_realokasi(), dan enki_bebas() di enki_memory.c agar saklar mode statis (Arena 5 MB, pembebasan serentak saat proses selesai) dan mode dinamis (Heap terlacak) bekerja konsisten di seluruh mesin.',
        ],
      },
    ],
  },
  {
    slug: 'pustaka-sowan',
    title: 'Modularitas: Pustaka .unll & Radar sowan',
    group: 'Sistem & Memori',
    description:
      'Cara menulis modul pustaka .unll, hukum dimensi perintah sowan, 5 tingkatan jalur pencarian Radar UNUL, serta perbandingan dengan baca().',
    keywords: ['sowan', 'unll', 'pustaka', 'modul', 'import', 'radar', 'lib'],
    readingMinutes: 4,
    sourceFiles: ['src/core_c/enki_interpreter.c', 'example/todo-gui/lib/gui.unll', 'tests/stress/app-unul/pustaka/modul_inti.unll'],
    lead: 'Perintah sowan memuat berkas pustaka .unll ke dalam ruang nama aktif melalui 5 jalur pencarian Radar UNUL — dan secara ketat menolak ekstensi .unul demi menjaga disiplin arsitektur.',
    sections: [
      {
        id: 'radar-5-jalur',
        heading: '5 Tingkatan Jalur Radar UNUL',
        paragraphs: [
          'Saat interpreter menemui sowan "nama.unll" (atau nama modul singkat seperti sowan gui), Radar UNUL menyisir lima lokasi berikut secara berurutan hingga berkas ditemukan:',
        ],
        bullets: [
          '1. Folder Lokal (./) — sejajar dengan skrip yang sedang dijalankan.',
          '2. Folder Pustaka Aplikasi (./lib/) — konvensi standar proyek multi-berkas UNUL.',
          '3. Jalur Sistem (/usr/lib/unul/ atau /opt/unul/lib/) — pustaka global lintas pengguna.',
          '4. Jalur User (~/.unul/lib/) — koleksi pustaka pribadi pengembang.',
          '5. Jalur Lokal User (~/.local/lib/unul/) — mengikuti spesifikasi XDG Linux.',
        ],
        codeTabs: [
          {
            label: 'lib/sapa.unll',
            language: 'unul',
            filename: 'lib/sapa.unll',
            code: `^^ Pustaka reusable berekstensi .unll
ciptakan fungsi salam_arsitek(nama) maka
    pulang "Halo, Arsitek " + nama + "!"
putus`,
          },
          {
            label: 'main.unul',
            language: 'unul',
            filename: 'main.unul',
            code: `datang
sowan "sapa.unll"
ketik(salam_arsitek("Enki"))
pergi`,
          },
        ],
      },
    ],
  },
  {
    slug: 'konkurensi-portal',
    title: 'Konkurensi: Utas Paralel & Portal Antar-Dimensi',
    group: 'Sistem & Memori',
    description:
      'Menjalankan fungsi secara asinkron di thread POSIX menggunakan utas/gaib, komunikasi aman dengan buka_portal(), lempar(), tangkap(), dan penundaan jeda().',
    keywords: ['utas', 'gaib', 'thread', 'pthread', 'portal', 'buka_portal', 'lempar', 'tangkap', 'jeda', 'konkurensi'],
    readingMinutes: 5,
    sourceFiles: ['src/core_c/enki_scheduler.c', 'src/core/enki_object.h', 'tests/c/tes_utas.unul'],
    lead: 'Didukung oleh pthread di level C, UNUL memungkinkan pemrosesan paralel non-blocking lewat kata kunci utas (atau gaib) dan pertukaran data bebas race-condition melalui ENKI_PORTAL.',
    sections: [
      {
        id: 'utas-latar-belakang',
        heading: 'Meluncurkan Utas Latar Belakang',
        paragraphs: [
          'Menambahkan kata kunci utas (atau sinonimnya gaib) di depan pemanggilan fungsi akan menjalankan fungsi tersebut pada thread terpisah sehingga alur utama langsung berlanjut tanpa menunggu.',
        ],
        codeTabs: [
          {
            label: 'tes_utas.unul',
            language: 'unul',
            filename: 'tests/c/tes_utas.unul',
            code: `datang
ciptakan fungsi tugas_berat() maka
    jeda("2s")
    ketik("Tugas berat di latar belakang SELESAI!")
putus

ketik("1. Memulai program...")
utas tugas_berat()  ^^ Dijalankan paralel tanpa memblokir
ketik("2. Program utama langsung lanjut!")

jeda("3s")
ketik("3. Program utama selesai.")
pergi`,
          },
        ],
      },
      {
        id: 'portal-komunikasi',
        heading: 'Sinkronisasi Aman dengan buka_portal, lempar & tangkap',
        paragraphs: [
          'Struct ENKI_PORTAL menyimpan antrian objek yang dilindungi oleh OS Wrapper Mutex (gembok) dan Condition Variable (sinyal), identik dengan pola Go Channels.',
        ],
        codeTabs: [
          {
            label: 'portal_channel.unul',
            language: 'unul',
            code: `datang
takdir.soft saluran = buka_portal()

ciptakan fungsi pekerja() maka
    jeda("1s")
    lempar(saluran, "Paket data dari utas pekerja")
putus

utas pekerja()
takdir.soft pesan = tangkap(saluran)
ketik("Diterima dari portal: " + pesan)
pergi`,
          },
        ],
      },
    ],
  },
  {
    slug: 'kompilator-llvm-bundling',
    title: 'Arsitektur Bundling, Kompilator LLVM & Visi UNCLE IDE',
    group: 'Sistem & Memori',
    description:
      'Peta jalan transisi Enki Engine dari Interpreter C ke Kompilator Native LLVM (LLVM IR, llc, lld, dan pustaka statis libunul_rt.a), Dualisme Visual Raylib vs SDL2, serta IDE mandiri UNCLE.',
    keywords: [
      'llvm',
      'compiler',
      'bundling',
      'static linking',
      'libunul_rt',
      'unul masak',
      'unul bangun',
      'raygui',
      'sdl2',
      'uncle ide',
      'bootstrapping',
      'transpiler',
    ],
    readingMinutes: 7,
    sourceFiles: ['src/cli/Makefile', 'src/gui/gui_renderer.c', 'docs/roadmap.md'],
    lead: 'Bagaimana pengembang aplikasi UNUL dapat merilis game maupun aplikasi desktop mandiri (.sabu, ELF Linux, atau .exe Windows) tanpa memaksa pengguna akhir menginstal GCC, Raylib, ataupun cURL.',
    sections: [
      {
        id: 'tiga-fase-bundling-llvm',
        heading: '3 Tahap Evolusi: Dari Interpreter C ke Kompilator Mandiri LLVM',
        paragraphs: [
          'Selama masa pengembangan mesin inti saat ini, Makefile menggunakan Dynamic Linking (-lm -lreadline -pthread -lcurl -lraylib) agar kompilasi ulang C selesai dalam ~1 detik setiap kali ada perubahan kode. Namun untuk distribusi ke pengembang akhir (end-developer), arsitektur UNUL mengikuti jejak Go dan Flutter melalui tiga tahap evolusi bundling:',
        ],
        table: {
          headers: ['Tahap Arsitektur', 'Mekanisme Eksekusi & Linking', 'Pengalaman End-Developer'],
          rows: [
            ['1. Interpreter C & Header-Only Raygui', 'AST dievaluasi langsung; raygui.h melebur ke biner unul saat make, pustaka lain ditautkan statis pada rilis', 'Cukup memasang satu biner unul tanpa perlu GCC'],
            ['2. LLVM Tahap 1 (JIT & C ABI / FFI)', 'AST diterjemahkan ke LLVM IR (.ll); fungsi C seperti DrawTexture atau GuiTextBox dipanggil langsung via jembatan C ABI', 'Kecepatan mesin native tanpa menulis ulang logika state UI'],
            ['3. LLVM Tahap Akhir (unul masak / bangun)', 'Kode .unul -> .ll -> llc (.o) -> lld (LLVM Linker internal) + libunul_rt.a (Raylib + Raygui + cURL + Arena/GC)', 'Menghasilkan executable mandiri (ELF / .exe / .sabu) siap sebar'],
          ],
        },
        callout: {
          variant: 'tip',
          title: 'Mengapa Refaktor TUI & Core Wajib Tuntas Sebelum LLVM',
          body: 'Interpreter C saat ini berperan sebagai Reference Implementation (Bapak Leluhur). Sebelum masuk ke tahap kristalisasi LLVM dan Self-Hosting Bootstrapping (kompilator UNUL yang ditulis dalam bahasa UNUL sendiri), seluruh perilaku memori, wrapping teks TUI, dan tata bahasa harus bersih di C.',
        },
      },
      {
        id: 'dualisme-visual-dan-uncle-ide',
        heading: 'Dualisme Visual (Raylib vs SDL2) & Visi UNCLE IDE / ImahStudio',
        paragraphs: [
          'Sebagaimana dualisme memori .ko (dinamis) dan .ku (statis), lapisan grafis UNUL dirancang bersifat Backend-Agnostic: pengembang kelak dapat memilih mesin "RAYLIB" untuk game dan perkakas ringan lintas platform, atau "SDL2" (+ Nuklear / CImGui Immediate Mode UI) untuk membangun aplikasi kelas berat.',
          'Kombinasi Immediate Mode UI sangat selaras dengan arsitektur stateless render UNUL dan menjadi fondasi bagi dua perkakas dogfooding resmi ekosistem: UNCLE (UNUL Native Compiler Language Engine — IDE mandiri lengkap dengan syntax highlighting, pohon berkas, dan debugger) serta ImahStudio / ImahAdmin (manajer visual database .imah tanpa ketergantungan Electron atau browser).',
        ],
        codeTabs: [
          {
            label: 'dualisme_visual.unul',
            language: 'unul',
            code: `datang
^^ Konsep pemilihan backend grafis di bawah satu sintaksis UNUL seragam
takdir.soft mesin_visual = "RAYLIB"  ^^ atau "SDL2" untuk aplikasi skala IDE
takdir.soft layar = ciptakan_jendela(mesin_visual, "UNCLE Studio Prototype", 1024, 640)

siklus selama layar.hidup == 1 maka
    gambar_kotak(layar, 24, 24, 320, 180, "#0D9373")
putus
pergi`,
          },
        ],
      },
    ],
  },
  {
    slug: 'otim-snul-ui',
    title: 'Antarmuka Native: OTIM & SNUL (TUI & Raylib GUI)',
    group: 'UI, Data & OS',
    description:
      'Membangun aplikasi desktop Raylib dan antarmuka terminal TUI dengan markup .otim (#!datang ... pergi!#), stylesheet .snul (@selector, :hover), serta manipulasi DOM reaktif retas_memori_dom().',
    keywords: ['otim', 'snul', 'gui', 'tui', 'raylib', 'raygui', 'muat_otim', 'muat_snul', 'tampilkan_gui', 'retas_memori_dom'],
    readingMinutes: 6,
    sourceFiles: ['src/otim/otim_lexer.h', 'src/snul/snul_lexer.h', 'src/gui/gui_renderer.c', 'example/todo-gui/login.otim', 'example/todo-gui/gaya.snul'],
    lead: 'Alih-alih menggambar piksel secara manual, UNUL memisahkan struktur tampilan (.otim) dan gaya visual (.snul) — satu pasang berkas yang dapat dirender ke terminal (TUI) maupun jendela grafis Raylib (GUI).',
    sections: [
      {
        id: 'markup-otim-snul',
        heading: 'Anatomi Berkas .otim dan .snul',
        paragraphs: [
          'Berkas .otim selalu dibuka dengan header #!datang dan ditutup dengan pergi!#. Tag mendukung atribut id="..." dan pengait gaya @nama_selector yang didefinisikan di berkas .snul (termasuk pseudo-state :hover).',
        ],
        codeTabs: [
          {
            label: 'login.otim',
            language: 'html',
            filename: 'example/todo-gui/login.otim',
            code: `#!datang
<wadah id="layar_login" @layar.utama>
    <judul id="t1"> === PORTAL TODO URANTIA === </judul>
    <masukan id="id_nama"> Nama Pengguna : </masukan>
    <masukan_sandi id="id_sandi"> Kata Sandi : </masukan_sandi>
    <teks id="id_notif" @teks.peringatan> </teks>
    <tombol id="btn_masuk" @tombol> Masuk Sistem </tombol>
</wadah>
pergi!#`,
          },
          {
            label: 'gaya.snul',
            language: 'css',
            filename: 'example/todo-gui/gaya.snul',
            code: `@layar.utama {
    warna_latar: #1E1E1EFF;
    warna_teks: #00FF00FF;
    susunan: kolom;
    lebar: penuh;
}

@tombol {
    warna_latar: #2C3E50FF;
    warna_teks: #FFFFFFFF;
    lebar: 300;
    tinggi: 40;
}

@tombol:hover {
    warna_latar: #E74C3CFF;
    warna_teks: #FFFFFFFF;
}`,
          },
          {
            label: 'app.unul',
            language: 'unul',
            filename: 'example/todo-gui/app.unul',
            code: `datang
untuk array.dinamis
sowan gui

takdir.soft ui_login = muat_otim("login.otim")
takdir.soft gaya_utama = muat_snul("gaya.snul")

^^ Perbarui teks notifikasi DOM secara dinamis
retas_memori_dom(ui_login, "id_notif", "Silakan masuk dengan akun Anda.")

^^ Render ke jendela Raylib GUI (atau tampilkan_tui untuk terminal)
takdir.soft respon = tampilkan_gui(ui_login, gaya_utama, "Portal Todo UNUL")
pergi`,
          },
        ],
      },
      {
        id: 'kanvas-game-tui',
        heading: 'Mode Kanvas Terminal untuk Mini-Game',
        paragraphs: [
          'Untuk aplikasi real-time seperti Snake atau Flappy Bird (lihat folder example/mini-games/), UNUL menyediakan primitif layar terminal langsung: layar_alternatif_buka(), layar_bersih(), layar_kursor(x, y), layar_piksel(), dan pembacaan input non-blocking layar_baca_tombol(). Saat di mode formulir blokir tampilkan_tui(), penekanan tombol ESC akan mengembalikan sinyal string "TUTUP_PAKSA" agar loop utama dapat menutup layar dengan anggun.',
        ],
      },
      {
        id: 'pola-state-router-dan-areanulis',
        heading: 'Pola State Router (Mini-RAM), Scrollbar <areanulis> & Jembatan .teks_input',
        paragraphs: [
          'Dalam kosakata filosofis Enki_Studio, berkas .otim membangun Rangka (Wujud sebagai elemen, Sifat sebagai atribut, Tanda sebagai ID/selector), sedangkan .snul mengatur Busana (Paras sebagai selector, Rona sebagai properti, Kadar sebagai ukuran, dan Tinta sebagai warna heksadesimal).',
          'Di tingkat C, mendeklarasikan variabel langsung dengan objek DOM (takdir.soft layar_sekarang = ui_login) akan memicu sihir_bangun_dimensi() yang memahat sub-ruang Mini RAM permanen pada kavling tersebut. Untuk membuat aplikasi SPA multi-layar yang berpindah mulus dari Login ke Dashboard, deklarasikan variabel router sebagai teks kosong terlebih dahulu sebelum mengisinya dengan objek DOM.',
          'Untuk input teks panjang, tag <areanulis> di gui_renderer.c dilengkapi pemotongan batas BeginScissorMode, word-wrapping otomatis, dukungan gulungan roda mouse 25px per takik (GetMouseWheelMove), auto-scroll ke bawah saat mengetik/Enter, serta salin-tempel papan klip (Ctrl+C / Ctrl+V) hingga 65.000 karakter. Saat membaca ketikan pengguna dari pustaka jembatan seperti lib/bridge.unll, selalu akses properti elemen.teks_input (bukan elemen.isi).',
        ],
        codeTabs: [
          {
            label: 'pola_router_spa.unul',
            language: 'unul',
            code: `datang
untuk array.dinamis
sowan "lib/bridge.unll"

takdir.soft ui_login = muat_otim("login.otim")
takdir.soft ui_dashboard = muat_otim("dashboard.otim")
takdir.soft gaya = muat_snul("gaya.snul")

^^ Pola Standar State Router GUI: inisialisasi teks kosong agar bebas penguncian Mini-RAM
takdir.soft layar_sekarang = ""
layar_sekarang = ui_login

takdir.soft aksi = tampilkan_gui(layar_sekarang, gaya, "Portal Urantia")
jika aksi == "btn_masuk" maka
    layar_sekarang = ui_dashboard
putus
pergi`,
          },
          {
            label: 'lib/bridge.unll',
            language: 'unul',
            filename: 'lib/bridge.unll',
            code: `^^ Membaca nilai kotak <masukan> atau <areanulis> dari pohon DOM Raylib/TUI
ciptakan fungsi ambil_nilai_ui(elemen_akar, target_id) maka
    jika elemen_akar.id == target_id maka
        ^^ Penting: gunakan .teks_input yang diisi gui_renderer.c (bukan .isi)
        pulang elemen_akar.teks_input
    putus
    pulang ""
putus`,
          },
        ],
      },
    ],
  },
  {
    slug: 'contoh-game-tui-gui',
    title: 'Contoh Game TUI & Aplikasi GUI UNUL',
    group: 'UI, Data & OS',
    description:
      'Bedah kode nyata 5 proyek interaktif dari repositori wisatamasalalu/unul: Snake Sakti, Flappy Kotak Sakti, Tic-Tac-Toe PvP & Bot, Monster CLI UNULZILLA, dan Todo GUI Multi-User Raylib.',
    keywords: [
      'game',
      'snake',
      'flappy',
      'tic-tac-toe',
      'monster',
      'unulzilla',
      'todo-gui',
      'tui',
      'gui',
      'layar_piksel',
      'layar_baca_tombol',
      'layar_alternatif_buka',
      'raylib',
    ],
    readingMinutes: 8,
    sourceFiles: [
      'example/mini-games/snake.unul',
      'example/mini-games/flappy.unul',
      'example/tic-tac-toe/app.unul',
      'example/monster-cli/main.unul',
      'example/todo-gui/app.unul',
    ],
    lead: 'Pelajari langsung cara membangun game terminal berlatensi rendah (TUI kanvas piksel) maupun aplikasi desktop grafis berbasis Raylib dari lima contoh nyata di repositori wisatamasalalu/unul.',
    showGameShowcase: true,
    sections: [
      {
        id: 'primitif-kanvas-tui',
        heading: 'Primitif Kanvas Terminal & Input Non-Blocking',
        paragraphs: [
          'Seluruh mini-game terminal di UNUL menggunakan buffer layar alternatif agar tidak mengotori riwayat terminal pengguna. Setiap frame dibersihkan lalu digambar ulang menggunakan koordinat (x, y) dan warna heksadesimal langsung dari fungsi C di tui_renderer.c.',
        ],
        table: {
          headers: ['Fungsi Bawaan', 'Peran di Game Loop', 'Contoh Pemakaian Nyata'],
          rows: [
            ['layar_alternatif_buka()', 'Masuk ke alternate screen buffer tanpa scroll', 'Dipanggil sekali sebelum siklus selama aktif'],
            ['layar_bersih()', 'Membersihkan kanvas di setiap tick frame', 'Awal iterasi loop Snake & Flappy'],
            ['layar_piksel(x, y, bentuk, hex)', 'Menggambar karakter piksel/garis berwarna', 'layar_piksel(50, y, "garis_v", "#4444FF")'],
            ['layar_cetak(x, y, teks, hex)', 'Mencetak skor, HUD, atau sprite teks di posisi presisi', 'layar_cetak(2, 22, "SKOR: " + skor, "#FFFF00")'],
            ['layar_baca_tombol()', 'Membaca tombol WASD / PANAH / SPASI / ESC non-blocking', 'Jika tombol == "PANAH_ATAS" maka arah = "ATAS"'],
            ['acak(min, maks)', 'Generator angka acak integer untuk makanan, pipa & Bot', 'makanan_x = acak(2, 48)'],
          ],
        },
        callout: {
          variant: 'tip',
          title: 'Indeks Array 1-Based di Semua Game UNUL',
          body: 'Baik koordinat ekor ular (ular_x[1]) maupun papan Tic-Tac-Toe (papan[1] hingga papan[9]) selalu menggunakan indeks mulai dari 1 mengikuti konvensi Enki Engine.',
        },
      },
      {
        id: 'bedah-5-proyek-nyata',
        heading: 'Penjelajah Interaktif 5 Game TUI & GUI Asli',
        paragraphs: [
          'Pilih salah satu dari lima proyek contoh di bawah ini untuk meninjau arsitektur loop, kontrol tombol, penyimpanan .imah, serta cuplikan kode sumber asli dari github.com/wisatamasalalu/unul.',
        ],
      },
    ],
  },
  {
    slug: 'imah-kripto-anu',
    title: 'Database Imah (.imah), Brankas .choe & Rahasia .anu',
    group: 'UI, Data & OS',
    description:
      'Persistensi objek bersarang di berkas .imah (ekspor, impor, tanam_imah, tarik_imah, cari_imah), penyegelan kriptografi .choe, hashing bergaram, serta pemuatan environment .anu.',
    keywords: ['imah', 'database', 'ekspor', 'impor', 'tanam_imah', 'tarik_imah', 'choe', 'enkripsi', 'hash', 'anu', 'tarik_rahasia'],
    readingMinutes: 6,
    sourceFiles: ['tests/c/tes_imah.unul', 'tests/c/tes_kripto.unul', 'example/todo-gui/app.unul'],
    lead: 'UNUL dilengkapi penyimpanan data persisten tanpa server eksternal (.imah), enkripsi berkas native (.choe), dan pemuatan kunci rahasia berbasis environment (.anu).',
    sections: [
      {
        id: 'database-imah',
        heading: 'Membekukan & Mengakses Data di Berkas .imah',
        paragraphs: [
          'Gunakan ekspor()/impor() untuk serialisasi objek kompleks secara menyeluruh, atau tanam_imah()/tarik_imah() untuk pembacaan dan penulisan kunci spesifik menggunakan dot-notation (contoh: "pengguna.enki").',
        ],
        codeTabs: [
          {
            label: 'tes_imah.unul',
            language: 'unul',
            filename: 'tests/c/tes_imah.unul',
            code: `datang
untuk array.dinamis

takdir.soft dewa = {
    "nama": "Enki",
    "gelar": "Arsitek",
    "kekuatan": ["Air", "Kecerdasan", "Ciptaan"],
    "status": {"hidup": 1, "energi": 9999}
}

^^ Membekukan objek ke kapsul .imah
ekspor(dewa, "kapsul_waktu.imah")

^^ Mencairkan kembali ke RAM
takdir.soft wujud_baru = impor("kapsul_waktu.imah")
ketik(wujud_baru.kekuatan[2]) ^^ Output: Kecerdasan

^^ Mutasi langsung berdasarkan jalur kunci
tanam_imah("database.imah", "pengguna.arsitek", hash("sandi_ku", "GARAM_1"))
takdir.soft tersimpan = tarik_imah("database.imah", "pengguna.arsitek")
pergi`,
          },
        ],
      },
      {
        id: 'kripto-choe-anu',
        heading: 'Encoding vs Hashing vs Enkripsi .choe & Rahasia .anu',
        paragraphs: [
          'UNUL memisahkan secara tegas tiga lapisan transformasi data: (1) Encoding via ke_base64() untuk menyematkan aset biner (gambar/audio) sebagai teks di dalam .imah tanpa perlindungan keamanan, (2) Hashing Lapangan via hash(sandi, GARAM) untuk menyamarkan satu kolom sensitif seperti kata sandi, dan (3) Enkripsi Dimensi Total via enkripsi_berkas() yang menyegel seluruh berkas ke format biner .choe. Sementara untuk manajemen secret, aktifkan pragma butuh .anu lalu panggil tarik_rahasia("NAMA_KUNCI").',
        ],
        codeTabs: [
          {
            label: 'rahasia_dan_choe.unul',
            language: 'unul',
            code: `datang
butuh .anu

takdir.hard KUNCI = tarik_rahasia("KUNCI_MUTLAK")
takdir.soft sandi_input = bisik("Masukkan kunci penyegelan: ")

^^ Menyegel CSV menjadi list_rahasia.choe
enkripsi_berkas("list_test.csv", sandi_input, "list_rahasia")

^^ Memulihkan kembali ke format asli
enkripsi_berkas("list_rahasia.choe", sandi_input, "list_pulih.csv")
pergi`,
          },
          {
            label: '.anu.example',
            language: 'bash',
            filename: '.anu.example',
            code: `KUNCI_MUTLAK=rahasia_dimensi_enki
GARAM_SANDI=garam_acak_produksi
MODE_DEBUG=1`,
          },
        ],
      },
      {
        id: 'hierarki-urantia-imah',
        heading: '9 Tingkat Hierarki Kosmologi Urantia pada Database .imah',
        paragraphs: [
          'Secara filosofis, sebuah berkas .imah disebut sebagai Griya (Database) yang terdiri atas Ruang (Tabel/Koleksi), Kamar (Baris/Objek), dan Sekat (Kolom/Kunci), serta mendukung ritual singkat 4-huruf huni(objek, "pusaka.imah") dan seru("pusaka.imah"). Untuk pemodelan data berskala besar di LinuxDNC, struktur .imah dipetakan ke sembilan tingkatan kosmologi Urantia dari unit terkecil ke pusat memori:',
        ],
        table: {
          headers: ['Tingkat Urantia', 'Padanan Struktur Data', 'Peran di Dalam Griya .imah & RAM'],
          rows: [
            ['1. Mortal', 'Nilai (Value / Primitive)', 'Data atomik terkecil seperti teks "Enki" atau angka 9999'],
            ['2. Urantia', 'Sekat / Kolom (Key)', 'Identitas lokal tempat nilai Mortal bernaung (mis. "nama", "energi")'],
            ['3. Satania', 'Kamar / Baris (Record)', 'Satu kesatuan objek utuh yang menghimpun beberapa Sekat'],
            ['4. Norlatiadek', 'Grup / Cluster', 'Konstelasi kumpulan objek dalam satu sub-domain'],
            ['5. Nebadon', 'Ruang / Tabel (Local Universe)', 'Wilayah koleksi utama bertema seragam di dalam aplikasi'],
            ['6. Orvonton', 'Berkas Fisik .imah (Superuniverse)', 'Satu unit berkas database .imah utuh di media penyimpanan'],
            ['7. Grand Universe', 'Relasi Multi-DB', 'Jaringan beberapa berkas .imah yang saling berelasi lintas modul'],
            ['8. Paradise', 'Akar Pointer (Root RAM)', 'Titik nol pusat gravitasi seluruh referensi memori di EnkiRAM'],
            ['9. Outer Space & Morontia', 'Nesting Tak Terbatas & Buffer', 'Kedalaman objek bersarang dinamis serta lapisan cache transisi'],
          ],
        },
      },
    ],
  },
  {
    slug: 'jaringan-os-biner',
    title: 'Jaringan HTTP, Biner (BLOB) & Eksekusi OS',
    group: 'UI, Data & OS',
    description:
      'Permintaan HTTP via libcurl (ambil, setor, ubah), manipulasi file biner & steganografi (baca_biner, gabung_biner, potong_biner, Base64), serta integrasi shell OS.',
    keywords: ['http', 'curl', 'ambil', 'setor', 'ubah', 'biner', 'blob', 'base64', 'stegano', 'eksekusi', 'jalankan'],
    readingMinutes: 4,
    sourceFiles: ['src/core_c/enki_network.c', 'src/core_c/enki_file_system.c', 'src/core_c/enki_os.c', 'tests/c/tes_jaringan.unul'],
    lead: 'Berkat tautan native ke libcurl dan syscall POSIX, skrip UNUL dapat menarik API eksternal, memproses byte biner gambar untuk steganografi, hingga mengorkestrasi perintah sistem Linux.',
    sections: [
      {
        id: 'http-curl',
        heading: 'Permintaan Jaringan & Penjaga Regex POSIX C (ambil, setor, ubah)',
        paragraphs: [
          'Fungsi ambil(url) melakukan HTTP GET langsung melalui libcurl, sementara setor() dan ubah() menangani pengiriman payload POST dan PUT. Sebelum membuka soket libcurl, Enki Engine menjalankan Penjaga Dimensi berbasis pustaka standar POSIX <regex.h> (REG_EXTENDED) dengan pola ^https?://[a-zA-Z0-9\\-\\.]+\\.[a-zA-Z]{2,}(/.*)?$.',
          'Validasi tingkat C ini mencegah pengembang menyalahgunakan setor() untuk memutasi variabel lokal dan langsung memicu Kiamat Tautan Dimensi Tidak Sah! bila argumen pertama bukan URL http:// atau https:// yang valid.',
        ],
        codeTabs: [
          {
            label: 'tes_jaringan.unul',
            language: 'unul',
            filename: 'tests/c/tes_jaringan.unul',
            code: `datang
takdir.soft data = ambil("https://raw.githubusercontent.com/wisatamasalalu/unul/main/README.MD")
ketik("Ukuran karakter respon Cloud: " + panjang(data))

^^ Mengirim payload JSON ke endpoint HTTPS yang lolos validasi regex.h
takdir.soft kirim = setor("https://httpbin.org/post", "{\\"sistem\\":\\"LinuxDNC\\"}")
ketik(kirim)
pergi`,
          },
        ],
      },
      {
        id: 'manipulasi-biner',
        heading: 'Manipulasi Buffer Biner (Frankenstein BLOB) & Base64',
        paragraphs: [
          'Operasi baca_biner(), panjang_biner(), potong_biner(), gabung_biner(), dan tulis_biner() bekerja langsung pada struct ENKI_BLOB (unsigned char*). Di folder tests/c/stegano.unul maupun skenario pengarsipan .kk, fitur ini dipakai untuk menyematkan gambar Base64 ke dalam .imah, membedah header berkas media dengan potong_biner(), atau menggabungkan potongan biner tanpa korupsi byte null.',
        ],
        codeTabs: [
          {
            label: 'biner_base64.unul',
            language: 'unul',
            code: `datang
takdir.soft mentah = baca_biner("logo.png")
ketik("Ukuran byte: " + panjang_biner(mentah))

takdir.soft encoded = ke_base64(mentah)
takdir.soft dipulihkan = dari_base64(encoded)
tulis_biner("logo_salinan.png", dipulihkan)
pergi`,
          },
        ],
      },
    ],
  },
  {
    slug: 'arsitektur-dufs',
    title: 'Arsitektur Sistem Berkas: DUFS, QFS & LELA',
    group: 'UI, Data & OS',
    description:
      'Spesifikasi teknis sistem berkas kustom LinuxDNC: Superblock 4096-byte DUFS (0x44554653), deduplikasi & superposisi polyglot QFS (--qfs), serta enkripsi 12-passphrase & Secure Erase LELA (--lela).',
    keywords: [
      'dufs',
      'qfs',
      'lela',
      'filesystem',
      'superblock',
      'mkfs.dufs',
      'fuse',
      'vfs',
      'copy-on-write',
      'snapshot',
      'subvolume',
      'polyglot',
      'secure erase',
    ],
    readingMinutes: 8,
    sourceFiles: ['include/dufs.h', 'src/mkfs.c', 'src/driver.c', 'src/qfs_dedup.c', 'src/lela_nuke.c'],
    lead: 'DUFS (DNC Unified File System — penyempurnaan dari nama purwarupa NDFS) adalah arsitektur sistem berkas blok 4096-byte yang memadukan satu driver inti dengan tiga kepribadian penyimpanan: DUFS standar serbaguna, QFS berdeduplikasi tinggi untuk server, dan LELA berkeamanan anti-forensik ekstrem.',
    sections: [
      {
        id: 'tiga-varian-mkfs-dufs',
        heading: 'Satu Driver, Tiga Kepribadian: DUFS vs QFS (--qfs) vs LELA (--lela)',
        paragraphs: [
          'Perkakas pemformat mkfs.dufs menggunakan satu struktur superblock terpadu berukuran tepat 4096 byte (__attribute__((packed))) agar selaras sempurna dengan halaman fisik SSD/NVMe 4K maupun sektor HDD klasik 512 byte:',
        ],
        table: {
          headers: ['Mode Sistem Berkas', 'Magic Number (Hex)', 'Bendera mkfs.dufs', 'Keunggulan & Kasus Penggunaan Utama'],
          rows: [
            ['DUFS (DNC Unified FS)', '0x44554653 ("DUFS")', '(default)', 'Symlink & UID/GID ala ext4, resize dinamis ala NTFS, berkas >4GB, CoW Snapshot (@ & @home), Directory Quotas & Cgroups IOPS'],
            ['QFS (Quantified FS)', '0x51465300 ("QFS\\0")', 'mkfs.dufs --qfs', 'Inline block hash deduplication (qfs_dedup_hash_ptr), kompresi tinggi, & mode Polyglot Superposition untuk web server /var/www'],
            ['LELA (Long Encryption Long Enhanced)', '0x4C454C41 ("LELA")', 'mkfs.dufs --lela', 'Kunci brankas 12 Passphrase, auto-shred saat hapus (Bit 5), sub-FS terisolasi per berkas, & ioctl ATA/NVMe Secure Erase'],
          ],
        },
        callout: {
          variant: 'info',
          title: 'Mengapa Berganti dari NDFS & Quantum ke DUFS & Quantified',
          body: 'Nama awal NDFS (Non-Dual File System) diubah menjadi DUFS untuk mencegah salah ketik perintah kritis terhadap mkfs.ntfs serta menghindari ambiguitas merek dagang, sementara QFS ditetapkan sebagai Quantified File System karena mesinnya secara matematis mengukur dan men-deduplikasi hash setiap blok data.',
        },
      },
      {
        id: 'struktur-superblock-dufs',
        heading: 'Anatomi Cetak Biru Superblock 4096-Byte (include/dufs.h)',
        paragraphs: [
          'Byte ke-0 pada partisi fisik maupun virtual disk menyimpan KTP sistem berkas lengkap dengan bitmask fitur (symlink, kompresi, enkripsi penuh, dynamic extend, polyglot superposition Bit 4 = 16, dan auto-shred LELA Bit 5 = 32) serta status pengosongan elektron NAND (LE_NUKE_HARDWARE vs LE_NUKE_SOFTWARE):',
        ],
        codeTabs: [
          {
            label: 'include/dufs.h',
            language: 'c',
            filename: 'include/dufs.h',
            code: `#ifndef DUFS_H
#define DUFS_H
#include <stdint.h>

#define MAGIC_DUFS 0x44554653 // ASCII "DUFS"
#define MAGIC_QFS  0x51465300 // ASCII "QFS\\0"
#define MAGIC_LELA 0x4C454C41 // ASCII "LELA"

#define LE_NUKE_NONE     0x00
#define LE_NUKE_HARDWARE 0x01 // ATA Secure Erase / NVMe Format (reset muatan sel NAND)
#define LE_NUKE_SOFTWARE 0x02 // Multi-pass random overwrite pada partisi parsial

struct dufs_ultimate_superblock {
    uint32_t magic_number;
    uint32_t fs_version;
    uint32_t block_size;           // 4096 byte (selaras halaman SSD/NVMe)
    uint64_t total_blocks;
    uint64_t free_blocks;
    uint64_t label_id;
    uint64_t inode_table_ptr;
    uint16_t root_uid;
    uint16_t root_gid;
    uint64_t super_extent_ptr;
    uint32_t feature_flags;        // Bit 0..3: Dasar, Bit 4: QFS Polyglot, Bit 5: LELA Shred
    uint64_t qfs_dedup_hash_ptr;   // Tabel hash deduplikasi blok QFS
    uint8_t  qfs_poly_mode;
    uint8_t  lela_salt[32];        // Garam kriptografi 12-passphrase LELA
    uint64_t lela_key_vault_ptr;
    uint8_t  lela_nuke_status;
    uint32_t checksum;
    uint8_t  reserved[3939];       // Menggenapkan ukuran tepat 4096 byte
} __attribute__((packed));

#endif`,
          },
          {
            label: 'Skenario Server Hybrid',
            language: 'bash',
            code: `# 1. Buat citra virtual disk 1 GB untuk eksperimen aman di pengguna biasa
dd if=/dev/zero of=uji_dufs.img bs=1M count=1024

# 2. Format sebagai QFS (Quantified FS) untuk direktori aplikasi web /var/www
./mkfs.dufs --qfs uji_dufs.img

# 3. Atribut NOCOW (+C) tetap didukung untuk folder database dengan tulis-acak padat
chattr +C /var/lib/imah_cluster`,
          },
        ],
      },
      {
        id: 'subvolume-kuota-dan-kernel',
        heading: 'Subvolume Anti-Brick, Directory Quotas & Integrasi VFS Kernel',
        paragraphs: [
          'DUFS mengadopsi konsep Subvolume terpisah (@ untuk sistem inti dan @home untuk data pengguna) sehingga apabila sistem gagal boot akibat kesalahan oprek driver, pengguna cukup memulihkan snapshot @ dalam hitungan detik tanpa memformat @home. Untuk lingkungan hosting multi-penyewa, DUFS menyediakan kuota berbasis ID direktori (misalnya membatasi /var/www/klien_a tepat 5 GB tanpa partisi virtual .img) yang berkoordinasi dengan Linux Cgroups guna membatasi IOPS.',
          'Dalam distribusi lintas platform, driver DUFS dapat dijalankan melalui dua jalur: (1) FUSE Userspace (CONFIG_FUSE_FS=y, termasuk pembacaan flashdisk OTG di Android non-root via USB Host API / Shizuku), atau (2) modul native Ring-0 di pohon sumber kernel LinuxDNC (fs/dufs/ dengan CONFIG_DUFS=y) agar partisi root dapat di-boot langsung oleh vmlinuz.',
        ],
      },
    ],
  },
  {
    slug: 'referensi-bawaan',
    title: 'Referensi Lengkap 60+ Fungsi Bawaan',
    group: 'Referensi & Deploy',
    description:
      'Kamus interaktif seluruh fungsi bawaan Enki Engine C lengkap dengan kategori, tanda tangan parameter, contoh penggunaan, dan lokasi berkas C aslinya.',
    keywords: ['referensi', 'api', 'fungsi', 'bawaan', 'stdlib', 'ketik', 'imah', 'otim', 'snul'],
    readingMinutes: 8,
    sourceFiles: ['src/core_c/enki_interpreter.c', 'src/core_c/enki_network.c', 'src/gui/gui_renderer.c'],
    lead: 'Cari dan saring seluruh fungsi standar bawaan yang terdaftar di Enki Engine (enki_interpreter.c, enki_network.c, enki_file_system.c, tui_renderer.c, dan gui_renderer.c).',
    showBuiltinExplorer: true,
    sections: [
      {
        id: 'indeks-fungsi',
        heading: 'Penjelajah Fungsi Standar UNUL',
        paragraphs: [
          'Gunakan filter kategori atau kotak pencarian di bawah untuk menemukan fungsi bawaan, parameter, dan contoh kode yang Anda butuhkan.',
        ],
      },
    ],
  },
  {
    slug: 'ekstensi-vscodium-tooling',
    title: 'Ekstensi VS Code / VSCodium, QA Fuzzing & Tooling',
    group: 'Referensi & Deploy',
    description:
      'Panduan ekstensi resmi wisatamasalalu.unul-lang untuk 6 dimensi berkas di VS Code & VSCodium (Open VSX), protokol pengujian ekstrem (Abyss Testing & Kernel Panic Audit), serta Self-Hosting Batch Test Runner.',
    keywords: [
      'vscode',
      'vscodium',
      'open vsx',
      'ovsx',
      'ekstensi',
      'tmlanguage',
      'syntax highlighting',
      'fuzzing',
      'stress test',
      'batch runner',
    ],
    readingMinutes: 6,
    sourceFiles: ['syntaxes/unul.tmLanguage.json', 'language-configuration.json', 'tests/stress/'],
    lead: 'Dukungan pewarnaan sintaksis hasil deep-screening langsung dari enki_lexer.c untuk enam ekstensi berkas ekosistem UNUL, lengkap dengan cara publikasi ke Open VSX Registry dan skrip penguji otomatis mandiri.',
    sections: [
      {
        id: 'ekstensi-enam-dimensi',
        heading: 'Dukungan 6 Dimensi Berkas & Publikasi ke Open VSX',
        paragraphs: [
          'Ekstensi resmi UNUL Ecosystem Support (wisatamasalalu.unul-lang) menyinkronkan seluruh daftar kata kunci dan 60+ fungsi bawaan C untuk menghidupkan warna, indentasi otomatis pada blok jika/maka/siklus/fungsi/jadwal, serta penutupan pasangan kurung dan tag OTIM pada enam format berkas sekaligus: .unul, .unll, .imah, .otim, .snul, dan .anu.',
        ],
        codeTabs: [
          {
            label: 'Struktur Ekstensi',
            language: 'text',
            filename: 'unul-extension/',
            code: `unul-extension/
├── .gitignore
├── LICENSE                      # Lisensi MIT
├── README.md
├── package.json                 # Manifest ekstensi & asosiasi 6 ekstensi berkas
├── language-configuration.json  # Smart indentation (maka..putus) & auto-closing <>
├── icon.png                     # Logo 128x128 piksel
└── syntaxes/
    └── unul.tmLanguage.json     # Grammar TextMate hasil sinkronisasi enki_lexer.c`,
          },
          {
            label: 'Instalasi & Open VSX',
            language: 'bash',
            code: `# Instalasi lokal untuk VSCodium atau VS Code di Linux
cp -r unul-extension ~/.vscode-oss/extensions/wisatamasalalu.unul-lang-1.0.4
cp -r unul-extension ~/.vscode/extensions/wisatamasalalu.unul-lang-1.0.4

# Publikasi rilis baru ke Open VSX Registry (Marketplace VSCodium)
npm install -g ovsx
ovsx publish -p <OPEN_VSX_ACCESS_TOKEN>`,
          },
        ],
      },
      {
        id: 'qa-fuzzing-dan-batch-runner',
        heading: 'Protokol QA Fuzzing & Self-Hosting Batch Test Runner',
        paragraphs: [
          'Setiap fitur baru di Enki Engine wajib melewati tiga lapis pengujian ekstrem sebelum dinyatakan stabil: (1) Abyss Testing untuk menguji percabangan dan perulangan bersarang dalam serta pewarisan sinyal pulang, (2) Math Madness & Time Paradox untuk memastikan mesin waktu balikan bebas kebocoran riwayat memori, dan (3) Kernel Panic Audit guna memverifikasi seluruh pelanggaran hukum bermuara ke pesan Kiamat Presisi resmi, bukan crash mentah OS.',
          'Dengan memadukan fungsi cari(), pecah_teks(), Hukum Tabu, dan meta-evaluator jalankan(), UNUL mampu menjalankan seluruh berkas ujian secara mandiri (self-hosting test runner):',
        ],
        codeTabs: [
          {
            label: 'uji_semua.unul',
            language: 'unul',
            filename: 'tests/uji_semua.unul',
            code: `datang
untuk array.dinamis

takdir.soft daftar_mentah = cari("tests/c/*.unul")
takdir.soft berkas_uji = pecah_teks(daftar_mentah, ",")
takdir.soft i = 1

siklus selama i <= panjang(berkas_uji) maka
    takdir.soft target = berkas_uji[i]
    coba
        jalankan(baca(target))
        ketik("[LULUS] " + target)
    tabu
        ketik("[TERTANGKAP TABU] " + target)
    pasrah
    i = i + 1
putus
pergi`,
          },
        ],
      },
    ],
  },
  {
    slug: 'deploy-mintlify',
    title: 'Deploy Cloudflare Workers, Statis & Paket Mintlify',
    group: 'Referensi & Deploy',
    description:
      'Panduan lengkap men-deploy portal dokumentasi UNUL ke Cloudflare Workers (@opennextjs/cloudflare dengan R2 Incremental Cache + Regional Cache, UNUL_KV, dan bebas Error 10143), GitHub Pages, Netlify, dan Vercel, serta ekspor ZIP MDX Mintlify.',
    keywords: [
      'deploy',
      'cloudflare workers',
      'opennext',
      'wrangler',
      'r2',
      'regional cache',
      'next_inc_cache_r2_bucket',
      'unul_kv',
      'worker_self_reference',
      '10143',
      'mintlify',
      'github pages',
      'netlify',
      'vercel',
      'docs.json',
    ],
    readingMinutes: 6,
    sourceFiles: ['wrangler.jsonc', 'open-next.config.ts', 'scripts/build.mjs', 'lib/deploy-config.ts'],
    lead: 'Publikasikan portal dokumentasi ini ke Cloudflare Workers (OpenNext + R2 Regional Cache), Vercel, Netlify, atau GitHub Pages dengan deteksi lingkungan otomatis, atau unduh seluruh 21 bab sebagai bundel ZIP MDX Mintlify siap pakai.',
    showDeployExport: true,
    sections: [
      {
        id: 'auto-config-multi-platform',
        heading: 'Auto-Konfigurasi Lintas Platform & Cloudflare Workers OpenNext',
        paragraphs: [
          'Portal dokumentasi UNUL dilengkapi detektor lingkungan otomatis di lib/deploy-config.ts dan skrip pembangun cerdas scripts/build.mjs yang mengenali Cloudflare Workers Builds (WORKERS_CI=1), Cloudflare Pages (CF_PAGES=1), Vercel (VERCEL=1), Netlify (NETLIFY=true), maupun GitHub Pages (GITHUB_ACTIONS=true).',
          'Khusus pada Cloudflare Workers dengan adaptor @opennextjs/cloudflare, repositori telah menyertakan wrangler.jsonc dan open-next.config.ts dengan empat binding produksi yang selaras: ASSETS untuk berkas statis, UNUL_KV untuk shortlink Kiamat Lab (/p/[id]) & cache respons AI, WORKER_SELF_REFERENCE yang menyelaraskan nama Worker ("wisatamasalalu") demi mencegah galat Cloudflare API 10143, serta NEXT_INC_CACHE_R2_BUCKET (bucket ai-studio-applet-opennext-cache) untuk incremental cache OpenNext.',
          'Di dalam open-next.config.ts, r2IncrementalCache dibungkus dengan withRegionalCache (mode "long-lived" dan shouldLazilyUpdateOnCacheHit: true) sehingga setiap cache halaman SSG/ISR disimpan persisten di R2 pada prefix incremental-cache/<BUILD_ID>/ sekaligus disajikan dengan latensi rendah dari Cloudflare Regional Cache untuk menghemat operasi baca Class B R2.',
        ],
        callout: {
          variant: 'tip',
          title: 'Aturan Emas WORKER_SELF_REFERENCE & R2 Bucket di Cloudflare Workers',
          body: 'Jika Anda men-deploy ke akun atau nama Worker berbeda, pastikan nilai "name" dan services[0].service di wrangler.jsonc diubah secara identik, serta pastikan bucket R2 pada r2_buckets[0].bucket_name (misalnya ai-studio-applet-opennext-cache) sudah dibuat di dashboard Cloudflare R2 sebelum menjalankan wrangler deploy.',
        },
      },
      {
        id: 'perbandingan-hosting',
        heading: 'Opsi Deployment: Cloudflare Workers, Vercel, Netlify, GitHub Pages & Mintlify',
        paragraphs: [
          'Pilih strategi deployment sesuai kebutuhan fitur: gunakan mode edge/server penuh (Cloudflare Workers, Vercel, atau Netlify) jika ingin mengaktifkan rute proxy server Gemini API (/api/gemini/*) dan R2/KV caching, atau gunakan GitHub Pages static export / paket ZIP MDX Mintlify untuk dokumentasi statis murni.',
        ],
        table: {
          headers: ['Platform', 'Deteksi Otomatis', 'Output Build', 'Status Fitur AI Server'],
          rows: [
            ['Cloudflare Workers', 'WORKERS_CI=1 (OpenNext)', '.open-next/worker.js + assets + R2/KV', 'Aktif Penuh (Workers + R2 Regional Cache + UNUL_KV)'],
            ['Vercel', 'VERCEL=1 (auto)', 'standalone / Next.js', 'Aktif Penuh (Serverless / Edge)'],
            ['Netlify', 'NETLIFY=true (auto)', '@netlify/plugin-nextjs', 'Aktif Penuh (Netlify Functions)'],
            ['Cloudflare Pages', 'CF_PAGES=1 (auto)', 'Pages Functions / Next', 'Aktif Penuh (Pages Functions)'],
            ['GitHub Pages', 'GITHUB_ACTIONS=true / DEPLOY_TARGET=github-pages', 'out/ (output: export)', 'Mode Statis (Kiamat Lab, Cari, SVG & ZIP aktif)'],
            ['Mintlify Cloud', 'Langsung dari repo GitHub', 'docs.json + 21 berkas *.mdx', 'Built-in Mintlify'],
          ],
        },
      },
    ],
  },
];

export const UNUL_GAME_EXAMPLES: UnulGameExample[] = [
  {
    id: 'snake',
    title: 'Snake Sakti (TUI)',
    mode: 'TUI Kanvas Piksel',
    repoPath: 'example/mini-games/snake.unul',
    controls: 'W / A / S / D atau Tombol Panah · ESC untuk keluar',
    persistence: 'skor_ular.imah (Highscore persisten)',
    keyApis: [
      'untuk array.dinamis',
      'layar_alternatif_buka()',
      'layar_bersih()',
      'layar_piksel(x, y, tipe, hex)',
      'layar_cetak(x, y, teks, hex)',
      'layar_baca_tombol()',
      'acak(2, 48)',
    ],
    summary:
      'Game ular klasik berbasis kanvas terminal berwarna heksadesimal (#4444FF dinding, #00FF00 tubuh ular, #FF0000 apel) dengan array dinamis koordinat ular_x dan ular_y.',
    architectureNotes: [
      'Memakai pragma untuk array.dinamis agar panjang tubuh ular (ular_x, ular_y) dapat tumbuh tak terbatas saat memakan apel.',
      'Setiap tick frame membaca tombol secara non-blocking lewat layar_baca_tombol() dengan pencegahan berbalik arah 180 derajat.',
      'Menggambar arena 50×20 memakai bentuk "garis_h", "garis_v", "titik", dan "penuh" langsung ke buffer terminal.',
    ],
    code: `datang
untuk array.dinamis

^^ Buka kanvas layar alternatif terminal (TUI)
layar_alternatif_buka()

takdir.soft ular_x = [10, 9, 8]
takdir.soft ular_y = [10, 10, 10]
takdir.soft arah = "KANAN"
takdir.soft makanan_x = acak(2, 48)
takdir.soft makanan_y = acak(2, 18)
takdir.soft skor = 0
takdir.soft hidup = 1

siklus selama hidup == 1 maka
    layar_bersih()

    ^^ Gambar dinding arena 50 x 20 berwarna biru (#4444FF)
    takdir.soft x = 1
    siklus selama x <= 50 maka
        layar_piksel(x, 1, "garis_h", "#4444FF")
        layar_piksel(x, 20, "garis_h", "#4444FF")
        x = x + 1
    putus

    ^^ Gambar makanan (#FF0000) & tubuh ular (#00FF00)
    layar_piksel(makanan_x, makanan_y, "titik", "#FF0000")
    layar_piksel(ular_x[1], ular_y[1], "penuh", "#00FF00")
    layar_cetak(2, 22, "SNAKE SAKTI | SKOR: " + skor, "#FFFF00")

    ^^ Input non-blocking WASD / Panah / ESC
    takdir.soft tombol = layar_baca_tombol()
    jika tombol == "w" atau tombol == "PANAH_ATAS" maka
        arah = "ATAS"
    putus
    jika tombol == "ESC" maka
        hidup = 0
    putus
    jeda("100ms")
putus
pergi`,
    sandboxCode: `datang
untuk array.dinamis
^^ Simulasi langkah pertama Snake Sakti (example/mini-games/snake.unul)
takdir.soft kepala_x = 10
takdir.soft kepala_y = 10
takdir.soft makanan_x = 11
takdir.soft skor = 0

kepala_x = kepala_x + 1
skor = skor + 10
takdir.soft ekor = ko(11, 10, 9)
ketik("Kepala Snake bergerak ke X = " + kepala_x)
ketik("Apel dimakan! Skor = " + skor)
ketik("Koordinat X tubuh = " + ekor)
pergi`,
  },
  {
    id: 'flappy',
    title: 'Flappy Kotak Sakti (TUI)',
    mode: 'TUI Kanvas Piksel',
    repoPath: 'example/mini-games/flappy.unul',
    controls: 'W / PANAH_ATAS / SPASI untuk mengepak · ESC untuk keluar',
    persistence: 'Stateless sesi terminal (reset instan)',
    keyApis: [
      'layar_alternatif_buka()',
      'layar_bersih()',
      'layar_piksel(x, y, tipe, hex)',
      'layar_baca_tombol()',
      'acak(6, 14)',
      'jeda("80ms")',
    ],
    summary:
      'Mini-game fisika gravitasi real-time: burung jatuh dengan percepatan kecepatan_y + 1, melompat ke atas dengan impuls -3, dan menghindari pipa bergerak dengan celah acak.',
    architectureNotes: [
      'Loop fisika sederhana namun responsif: tombol lompat langsung menimpa kecepatan_y = -3 sementara gravitasi menambah +1 di setiap frame.',
      'Pipa bergeser ke kiri sebesar 3 kolom per tick (pipa_x = pipa_x - 3) dan di-respawn di kanan layar dengan celah vertikal acak(6, 14).',
      'Tabrakan mendeteksi batas atas/bawah layar (burung_y >= 20 atau burung_y <= 1) maupun tumbukan kolom pipa.',
    ],
    code: `datang
layar_alternatif_buka()

takdir.soft burung_y = 10
takdir.soft kecepatan_y = 0
takdir.soft pipa_x = 46
takdir.soft celah_y = acak(6, 14)
takdir.soft skor = 0
takdir.soft jalan = 1

siklus selama jalan == 1 maka
    layar_bersih()

    ^^ Baca tombol kepak sayap non-blocking
    takdir.soft tombol = layar_baca_tombol()
    jika tombol == "w" atau tombol == "PANAH_ATAS" atau tombol == " " maka
        kecepatan_y = -3
    putus
    jika tombol == "ESC" maka
        jalan = 0
    putus

    ^^ Fisika gravitasi & pergerakan pipa
    kecepatan_y = kecepatan_y + 1
    burung_y = burung_y + kecepatan_y
    pipa_x = pipa_x - 3

    jika pipa_x < 2 maka
        pipa_x = 48
        celah_y = acak(6, 14)
        skor = skor + 1
    putus

    ^^ Deteksi tabrakan lantai / langit-langit
    jika burung_y >= 20 atau burung_y <= 1 maka
        jalan = 0
    putus

    layar_piksel(10, burung_y, "penuh", "#FFFF00")
    layar_cetak(2, 22, "FLAPPY KOTAK SAKTI | SKOR: " + skor, "#00FFAA")
    jeda("80ms")
putus
pergi`,
    sandboxCode: `datang
^^ Simulasi fisika Flappy Kotak Sakti (example/mini-games/flappy.unul)
takdir.soft burung_y = 10
takdir.soft kecepatan_y = -3
takdir.soft pipa_x = 46
takdir.soft skor = 0

kecepatan_y = kecepatan_y + 1
burung_y = burung_y + kecepatan_y
pipa_x = pipa_x - 3
skor = skor + 1

ketik("Burung Y setelah kepak = " + burung_y)
ketik("Pipa X bergeser ke     = " + pipa_x)
ketik("Skor melewati celah    = " + skor)
pergi`,
  },
  {
    id: 'tictactoe',
    title: 'Tic-Tac-Toe PvP & Bot',
    mode: 'TUI Interaktif',
    repoPath: 'example/tic-tac-toe/app.unul',
    controls: 'Pilih Mode 1 (Bot) / 2 (PvP) · Navigasi sel 1–9',
    persistence: 'Memori papan array dinamis 1-indexed',
    keyApis: [
      'untuk array.dinamis',
      'layar_bersih()',
      'acak(1, 2)',
      'tanya(prompt)',
      'ciptakan fungsi ... maka ... putus',
    ],
    summary:
      'Permainan papan 3×3 lengkap dengan menu pilihan mode (Lawan Komputer Bot vs Player vs Player), pengacakan adil simbol X/O, dan pemeriksaan 8 garis kemenangan.',
    architectureNotes: [
      'Menyimpan papan pada array 1-indexed berukuran 9 sel aktif ("-" untuk kosong, "X" dan "O" untuk terisi).',
      'Pada mode Bot, peran siapa yang mulai lebih dulu diundi memakai acak(1, 2) sehingga permainan adil.',
      'Validasi langkah mencegah pemain menimpa kotak yang sudah terisi sebelum berganti giliran.',
    ],
    code: `datang
untuk array.dinamis

takdir.soft papan = ["-", "-", "-", "-", "-", "-", "-", "-", "-"]
ketik("=== TIC-TAC-TOE UNUL ===")
ketik("1. Lawan Komputer (Bot)")
ketik("2. Player vs Player")
takdir.soft mode = tanya("Pilih mode (1/2): ")

^^ Undian peran X / O secara adil
takdir.soft undi = acak(1, 2)
takdir.soft pemain_simbol = "X"
jika undi == 2 maka
    pemain_simbol = "O"
putus

ciptakan fungsi cetak_papan(p) maka
    ketik(" " + p[1] + " | " + p[2] + " | " + p[3])
    ketik("---+---+---")
    ketik(" " + p[4] + " | " + p[5] + " | " + p[6])
    ketik("---+---+---")
    ketik(" " + p[7] + " | " + p[8] + " | " + p[9])
putus

papan[5] = pemain_simbol
cetak_papan(papan)
ketik("Anda bermain sebagai: " + pemain_simbol + " (Mode " + mode + ")")
pergi`,
    sandboxCode: `datang
untuk array.dinamis
^^ Contoh papan Tic-Tac-Toe 1-indexed (example/tic-tac-toe/app.unul)
takdir.soft baris1 = ko("X", "O", "-")
takdir.soft baris2 = ko("-", "X", "-")
takdir.soft baris3 = ko("O", "-", "X")
ketik("Baris 1: " + baris1)
ketik("Baris 2: " + baris2)
ketik("Baris 3: " + baris3)
ketik("Diagonal utama penuh -> X menang!")
pergi`,
  },
  {
    id: 'monster-cli',
    title: 'UNULZILLA Monster CLI',
    mode: 'Hibrida TUI + OTIM/SNUL',
    repoPath: 'example/monster-cli/main.unul',
    controls: 'Tombol OTIM: Beri Makan · Ajak Main · Tidur · Simpan & Keluar',
    persistence: 'monster.imah (Save/Load otomatis dengan Hukum Tabu)',
    keyApis: [
      'muat_snul("gaya.snul")',
      'cari("monster.imah")',
      'impor("monster.imah")',
      'ekspor(db, "monster.imah")',
      'tampilkan_tui(otim, snul)',
      'coba ... tabu ... pasrah',
    ],
    summary:
      'Virtual pet ala Tamagotchi yang menggabungkan markup .otim dinamis, stylesheet .snul, ekspresi ASCII monster adaptif, dan save game persisten .imah yang dilindungi perisai Hukum Tabu.',
    architectureNotes: [
      'Memeriksa keberadaan monster.imah saat boot; jika file belum ada atau rusak, blok coba/tabu menangkap Kiamat dan menetaskan monster baru.',
      'Merakit string markup #!datang ... <areanulis id="layar_monster"> ... pergi!# secara dinamis sesuai mood monster: ( O _ O ) saat bahagia atau ( T _ T ) saat lapar.',
      'Setiap interaksi (makan, main, tidur) mengubah stat_lapar, stat_bahagia, dan stat_umur lalu menyimpan ulang ke monster.imah.',
    ],
    code: `datang
untuk array.dinamis

takdir.soft gaya = muat_snul("gaya.snul")
takdir.soft stat_lapar = 20
takdir.soft stat_bahagia = 80
takdir.soft stat_umur = 1

^^ Muat data monster dari monster.imah dengan perisai Hukum Tabu
jika cari("monster.imah") == 1 maka
    coba
        takdir.soft db = impor("monster.imah")
        stat_lapar = db.lapar
        stat_bahagia = db.bahagia
        stat_umur = db.umur
    tabu
        ketik("Save lama rusak, menetaskan UNULZILLA baru...")
    pasrah
putus

^^ Tentukan ekspresi ASCII berdasarkan status mood
takdir.soft wajah = "( O _ O )  Bahagia!"
jika stat_lapar > 70 maka
    wajah = "( T _ T )  Lapar banget!"
putus

^^ Rakit UI .otim dinamis dan tampilkan di terminal (TUI)
takdir.soft ui_otim = "#!datang\\n<wadah id=\\"utama\\">\\n<judul>=== UNULZILLA v1 ===</judul>\\n<areanulis id=\\"layar_monster\\">" + wajah + "</areanulis>\\n<tombol id=\\"btn_makan\\">Beri Makan</tombol>\\n</wadah>\\npergi!#"
ketik("Umur UNULZILLA: " + stat_umur + " hari | " + wajah)
pergi`,
    sandboxCode: `datang
^^ Simulasi status & perisai Hukum Tabu UNULZILLA (example/monster-cli/main.unul)
takdir.soft stat_lapar = 25
takdir.soft stat_bahagia = 85
takdir.soft wajah = "( O _ O ) Bahagia!"

coba
    ketik("Memeriksa brankas monster.imah...")
    ketik("Status UNULZILLA -> Lapar: " + stat_lapar + ", Bahagia: " + stat_bahagia)
    ketik("Ekspresi: " + wajah)
tabu
    ketik("Fallback menetaskan monster baru.")
pasrah
pergi`,
  },
  {
    id: 'todo-gui',
    title: 'Todo GUI Multi-User SPA',
    mode: 'GUI Desktop Raylib',
    repoPath: 'example/todo-gui/app.unul',
    controls: 'Mouse & Keyboard native Raylib (Login, Register, Reset, Dashboard)',
    persistence: 'database.imah + .anu (KUNCI_MUTLAK & hash sandi)',
    keyApis: [
      'butuh .anu',
      'tarik_rahasia("KUNCI_MUTLAK")',
      'muat_otim("login.otim")',
      'muat_snul("gaya.snul")',
      'tampilkan_gui(ui, gaya, judul)',
      'retas_memori_dom(ui, id, teks)',
      'tanam_imah / tarik_imah / hash',
    ],
    summary:
      'Aplikasi desktop grafis multi-halaman penuh di atas Raylib + Raygui: memiliki alur autentikasi lengkap (Login, Register, Reset Sandi) dan Dashboard Todo per pengguna.',
    architectureNotes: [
      'Memisahkan 4 layar tampilan dalam berkas .otim terpisah (login.otim, register.otim, reset.otim, dashboard.otim) dengan satu tema terpusat gaya.snul.',
      'Menggunakan pragma butuh .anu dan tarik_rahasia("KUNCI_MUTLAK") sebagai garam kriptografi untuk fungsi hash(sandi, GARAM) sebelum ditulis via tanam_imah().',
      'Pembaruan pesan galat atau daftar tugas langsung menyuntikkan teks baru ke node DOM dengan retas_memori_dom(ui, "id_notif", pesan) tanpa memuat ulang jendela.',
    ],
    code: `datang
untuk array.dinamis
butuh .anu
sowan gui

takdir.hard GARAM = tarik_rahasia("KUNCI_MUTLAK")
takdir.soft ui_login = muat_otim("login.otim")
takdir.soft ui_dash  = muat_otim("dashboard.otim")
takdir.soft gaya     = muat_snul("gaya.snul")

^^ Perbarui teks notifikasi DOM sebelum jendela Raylib tampil
retas_memori_dom(ui_login, "id_notif", "Masukkan akun untuk membuka Dashboard Todo.")

^^ Render jendela desktop native via Raylib
takdir.soft aksi = tampilkan_gui(ui_login, gaya, "Portal Todo UNUL")

^^ Contoh penyimpanan akun terenkripsi ke database.imah
takdir.soft sandi_aman = hash("rahasia_arsitek", GARAM)
tanam_imah("database.imah", "pengguna.enki.sandi", sandi_aman)
ketik("Hash tersimpan aman di database.imah!")
pergi`,
    sandboxCode: `datang
^^ Simulasi alur sesi Todo GUI Multi-User (example/todo-gui/app.unul)
takdir.hard GARAM = "KUNCI_MUTLAK_ENKI"
takdir.soft pengguna = "arsitek_unul"
takdir.soft pesan_dom = "Selamat datang kembali di Portal Todo UNUL"

pengguna |> huruf_besar() |> ketik()
ketik("DOM #id_notif => " + pesan_dom)
ketik("Garam kripto aktif: " + GARAM)
pergi`,
  },
];

export const ENV_AUTO_CONFIG_TEMPLATE = `# GEMINI_API_KEY: Server-side only (Vercel / Netlify / Cloudflare / AI Studio)
GEMINI_API_KEY="MY_GEMINI_API_KEY"

# DEPLOY_TARGET: auto | github-pages | vercel | netlify | cloudflare | standalone
# Nilai "auto" otomatis mendeteksi penyedia hosting dari environment CI/CD.
DEPLOY_TARGET="auto"

# NEXT_PUBLIC_BASE_PATH: Isi "/nama-repo" untuk GitHub Pages project site, atau "" untuk domain root
NEXT_PUBLIC_BASE_PATH=""

# NEXT_PUBLIC_ENABLE_AI: auto | true | false
# Pada GitHub Pages (static export), "auto" otomatis beralih ke mode dokumentasi statis.
NEXT_PUBLIC_ENABLE_AI="auto"`;

export const DEPLOY_CONFIG_SNIPPETS: Record<string, { label: string; filename: string; language: string; code: string }> = {
  env: {
    label: 'Auto-Config (.env)',
    filename: '.env.example',
    language: 'bash',
    code: ENV_AUTO_CONFIG_TEMPLATE,
  },
  github: {
    label: 'GitHub Pages',
    filename: '.github/workflows/deploy-docs.yml',
    language: 'yaml',
    code: `name: Deploy UNUL Docs to GitHub Pages
on:
  push:
    branches: ["main"]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  build_and_deploy:
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      # Hapus rute API server khusus saat build statis GitHub Pages
      - name: Siapkan mode static export
        run: rm -rf app/api
      - name: Build static export otomatis
        env:
          DEPLOY_TARGET: github-pages
          NEXT_PUBLIC_BASE_PATH: "/\${{ github.event.repository.name }}"
          NEXT_PUBLIC_ENABLE_AI: "false"
        run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./out
      - id: deployment
        uses: actions/deploy-pages@v4`,
  },
  netlify: {
    label: 'Netlify',
    filename: 'netlify.toml',
    language: 'toml',
    code: `[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"

[build.environment]
  NODE_VERSION = "20"
  DEPLOY_TARGET = "auto"`,
  },
  vercel: {
    label: 'Vercel',
    filename: 'vercel.json',
    language: 'json',
    code: `{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "regions": ["sin1"]
}`,
  },
  cloudflare: {
    label: 'Cloudflare Workers',
    filename: 'wrangler.jsonc',
    language: 'json',
    code: `{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "wisatamasalalu",
  "main": ".open-next/worker.js",
  "compatibility_date": "2025-05-05",
  "compatibility_flags": [
    "nodejs_compat",
    "global_fetch_strictly_public"
  ],
  "assets": {
    "directory": ".open-next/assets",
    "binding": "ASSETS"
  },
  "services": [
    {
      "binding": "WORKER_SELF_REFERENCE",
      "service": "wisatamasalalu"
    }
  ],
  "kv_namespaces": [
    {
      "binding": "UNUL_KV"
    }
  ],
  "r2_buckets": [
    {
      "binding": "NEXT_INC_CACHE_R2_BUCKET",
      "bucket_name": "ai-studio-applet-opennext-cache"
    }
  ],
  "observability": {
    "enabled": true
  }
}`,
  },
};

export const GENERATED_UNUL_README = `# UNUL — Unified Native Universal Language & Enki Engine

**UNUL** adalah bahasa pemrograman beridiom bahasa Indonesia yang ditenagai oleh **Enki Engine** dalam bahasa C murni — sekaligus pilar bahasa penopang dalam **Trilogi Suci Enki_Studio** bersama sistem berkas **DUFS / QFS / LELA** dan sistem operasi **LinuxDNC (DESI UI, GAS & IDA)**.

## Fitur Utama

- **Enki Engine Native C**: Dikompilasi dengan \`gcc\` bersama \`libreadline\`, \`pthread\`, \`libcurl\`, dan \`raylib\` (+ \`raygui.h\` header-only), dengan peta jalan menuju kompilator mandiri **LLVM** (\`unul masak\` / \`libunul_rt.a\`).
- **Diagnostik Cerdas (Kiamat Presisi)**: Pesan galat bergaya GCC dengan \`harapkan_token()\`, \`PANDUAN CERDAS\`, saran perbaikan typo variabel Levenshtein (\`cari_saran_typo\`), dan log kotak hitam \`unul.diary\`.
- **Filosofi Non-Dualitas & Memori Dual-Mode**: Pemisahan tegas \`hampa\` (\`ENKI_KOSONG\`) dari \`0\`, pilihan \`untuk array.statis\` (Kolam Arena 5 MB, \`ku()\`) vs \`untuk array.dinamis\` (Heap, \`ko()\`), serta mesin waktu undo \`balikan\`.
- **UI Deklaratif OTIM & SNUL**: Satu pasangan berkas \`.otim\` + \`.snul\` untuk terminal (\`tampilkan_tui\`) dan desktop Raylib (\`tampilkan_gui\`), lengkap dengan kanvas game piksel dan elemen \`<areanulis>\` bergulung.
- **Database Imah (Hierarki Urantia), Kripto & Kemasan**: Persistensi objek 9-tingkat di \`.imah\` (\`ekspor\`/\`impor\`, \`huni\`/\`seru\`), brankas \`.choe\`, rahasia \`.anu\`, serta bundel distribusi \`.sabu\` & arsip *Kantong Kempes* (\`.kk\`).

## Instalasi & Kompilasi

\`\`\`bash
sudo apt install -y build-essential libreadline-dev libcurl4-openssl-dev libraylib-dev
git clone https://github.com/wisatamasalalu/unul.git
cd unul/src/cli && make build
cd ../..
./bin/unul ayo example/kalkulator/main.unul
\`\`\`

## Contoh Cepat

\`\`\`unul
datang
takdir.hard SEMESTA = "Enki Engine"
takdir.soft pesan = "halo dunia unul"

ketik("Selamat datang di " + SEMESTA)
pesan |> huruf_besar() |> ketik()
pergi
\`\`\`

## Perintah CLI

| Perintah | Keterangan |
| :--- | :--- |
| \`unul ayo main.unul\` | Menjalankan kitab UNUL |
| \`unul\` | Membuka REPL interaktif (\`unul>\`) |
| \`unul ingat lib/alat.unll\` | Menyimpan pustaka/berkas ke \`.ingatan-unul\` |
| \`unul ingat list\` | Melihat daftar kenangan aktif |
| \`unul lupa semua\` | Menghapus seluruh kenangan |

## Lisensi & Penulis

Dikembangkan oleh [@wisatamasalalu](https://github.com/wisatamasalalu/unul).
`;

export function getDocBySlug(slug: string): DocPage | undefined {
  return UNUL_DOC_PAGES.find((p) => p.slug === slug);
}

export function getAdjacentDocs(slug: string): { prev: DocPage | null; next: DocPage | null } {
  const orderedSlugs = DOC_GROUPS.flatMap((g) => g.slugs);
  const idx = orderedSlugs.indexOf(slug);
  if (idx === -1) return { prev: null, next: null };
  const prev = idx > 0 ? getDocBySlug(orderedSlugs[idx - 1]) ?? null : null;
  const next = idx < orderedSlugs.length - 1 ? getDocBySlug(orderedSlugs[idx + 1]) ?? null : null;
  return { prev, next };
}

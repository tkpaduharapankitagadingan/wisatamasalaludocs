export interface KiamatDiagnostic {
  severity: 'KIAMAT SINTAKSIS' | 'KIAMAT SISTEM';
  file: string;
  line: number;
  column: number;
  message: string;
  hint: string;
  diaryEntry: string;
}

export interface UnulRunResult {
  success: boolean;
  output: string[];
  diagnostics: KiamatDiagnostic[];
  variables: Record<string, { value: string; immutable: boolean; type: string }>;
  pragmas: string[];
  shieldedByTabu: boolean;
}

export interface UnulSample {
  id: string;
  title: string;
  category: 'valid' | 'broken';
  summary: string;
  code: string;
}

export const UNUL_SANDBOX_SAMPLES: UnulSample[] = [
  {
    id: 'pipa-dasar',
    title: 'Pipa Aliran & Takdir',
    category: 'valid',
    summary: 'Deklarasi variabel lunak/keras dan pemrosesan teks berantai dengan operator pipa (|>).',
    code: `datang
^^ Contoh program valid UNUL dengan Pipa Aliran
takdir.hard SEMESTA = "Enki Engine"
takdir.soft pesan = "halo dunia unul"

ketik("Selamat datang di " + SEMESTA)
pesan |> huruf_besar() |> ketik()
pesan |> udang() |> ketik()
ketik("Hex 255 = " + ke_hex(255))
pergi`,
  },
  {
    id: 'sowan-ditolak',
    title: 'Salah: Sowan .unul',
    category: 'broken',
    summary: 'Memicu Peringatan Dimensi saat mencoba memuat file .unul memakai perintah sowan.',
    code: `datang
^^ Sengaja salah: sowan hanya mengizinkan pustaka .unll
sowan "pustaka.unul"
ketik("Baris ini tidak akan tercapai")
pergi`,
  },
  {
    id: 'bagi-nol',
    title: 'Salah: Bagi Nol (Hukum Enlil)',
    category: 'broken',
    summary: 'Memicu Kehancuran Dimensi saat membagi angka dengan nol tanpa perisai coba/tabu.',
    code: `datang
takdir.soft energi = 100
takdir.soft pembagi = 0
ketik("Menghitung rasio dimensi...")
ketik(energi / pembagi)
pergi`,
  },
  {
    id: 'tabu-perisai',
    title: 'Perisai Hukum Tabu',
    category: 'valid',
    summary: 'Menangkap Kiamat pembagian nol dengan aman menggunakan blok coba ... tabu ... pasrah.',
    code: `datang
ketik("=== MENGUJI PERISAI HUKUM TABU ===")
coba
    ketik("Memasuki zona berbahaya...")
    ketik(10 / 0)
    ketik("Ini tidak akan pernah tercetak!")
tabu
    ketik("Perisai Tabu aktif! OS berhasil diselamatkan dari kiamat.")
    ketik("Sistem dapat melanjutkan operasi dengan aman.")
pasrah
ketik("Program selesai dengan selamat!")
pergi`,
  },
  {
    id: 'takdir-dilanggar',
    title: 'Salah: Ubah takdir.hard',
    category: 'broken',
    summary: 'Memicu Hukum Takdir Dilanggar saat mencoba mengubah konstanta abadi takdir.hard.',
    code: `datang
takdir.hard KUNCI_MUTLAK = "ORVONTON-77"
ketik("Kunci awal: " + KUNCI_MUTLAK)
^^ Sengaja salah: mencoba mutasi takdir.hard
KUNCI_MUTLAK = "RETAS"
pergi`,
  },
  {
    id: 'typo-variabel',
    title: 'Salah: Typo Variabel (Fuzzy Hint)',
    category: 'broken',
    summary: 'Mesin Enki mendeteksi salah ketik nama variabel dan menyarankan nama terdekat.',
    code: `datang
takdir.soft pengguna_utama = "Arsitek Enki"
^^ Sengaja typo: penguna_utama (kurang satu huruf 'g')
ketik(penguna_utama)
pergi`,
  },
  {
    id: 'array-tertidur',
    title: 'Salah: Sihir Array Tertidur',
    category: 'broken',
    summary: 'Memanggil ko() tanpa mengaktifkan pragma "untuk array.dinamis".',
    code: `datang
^^ Lupa menambahkan: untuk array.dinamis
takdir.soft daftar = ko("Batu", "Kertas", "Gunting")
ketik(daftar)
pergi`,
  },
  {
    id: 'lupa-putus',
    title: 'Salah: Blok Tanpa putus',
    category: 'broken',
    summary: 'Memicu Kiamat Parser saat blok jika ... maka tidak ditutup dengan kata kunci putus.',
    code: `datang
takdir.soft level = 9
jika level > 5 maka
    ketik("Akses Arsitek diterima")
^^ Lupa menulis kata kunci 'putus' di akhir blok
pergi`,
  },
  {
    id: 'flappy-fisika',
    title: 'Game: Fisika Flappy & Papan',
    category: 'valid',
    summary: 'Simulasi satu tick fisika gravitasi Flappy Kotak Sakti dan alokasi papan Tic-Tac-Toe dinamis.',
    code: `datang
untuk array.dinamis
^^ Fisika gravitasi & lompatan dari example/mini-games/flappy.unul
takdir.soft burung_y = 10
takdir.soft kecepatan_y = -3
takdir.soft pipa_x = 40
takdir.soft skor = 0

^^ Simulasi 1 frame gravitasi & pipa berjalan
kecepatan_y = kecepatan_y + 1
burung_y = burung_y + kecepatan_y
pipa_x = pipa_x - 3
skor = skor + 10

takdir.soft papan = ko("X", "O", "-")
ketik("Posisi burung Y = " + burung_y)
ketik("Posisi pipa X   = " + pipa_x)
ketik("Skor saat ini   = " + skor)
ketik("Papan aktif     = " + papan)
pergi`,
  },
  {
    id: 'panah-balikan',
    title: 'Panah (=>), Sisipan & balikan',
    category: 'valid',
    summary: 'Fungsi panah anonim AST_FUNGSI_PANAH, sisipan teks "{var}", dan mesin waktu undo balikan.',
    code: `datang
takdir.soft arsitek = "LinuxDNC"
takdir.soft kali_dua = (x) => x * 2
takdir.soft status_server = "Mati"

^^ Mutasi lalu putar balik waktu dengan 'balikan'
status_server = "Menyala"
balikan status_server

ketik("Halo {arsitek}, hasil panah = " + kali_dua(50))
ketik("Status setelah balikan = {status_server}")
pergi`,
  },
  {
    id: 'dosa-jaringan',
    title: 'Salah: Dosa Jaringan (Regex URL)',
    category: 'broken',
    summary: 'Validasi regex.h POSIX menolak setor() ketika argumen pertama bukan URL http/https.',
    code: `datang
^^ Sengaja salah: memakai setor() untuk nama lokal, bukan URL http(s)://
takdir.soft payload = "data_rahasia"
setor("tugas_lokal", payload)
pergi`,
  },
  {
    id: 'lupa-kurung',
    title: 'Salah: Kurung Hilang (harapkan_token)',
    category: 'broken',
    summary: 'Penjaga tata bahasa harapkan_token() di enki_parser.c menangkap fungsi yang kehilangan ")".',
    code: `datang
^^ Sengaja lupa menutup kurung ')' pada pemanggilan ketik
ketik("Menyalakan Mesin DUFS..."
pergi`,
  },
];

const POSIX_URL_REGEX = /^https?:\/\/[a-zA-Z0-9\-.]+\.[a-zA-Z]{2,}(\/.*)?$/;

export function levenshteinDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

export function findTypoSuggestion(target: string, knownNames: string[]): string | null {
  let best: string | null = null;
  let minDistance = 3; // Matches enki_interpreter.c cari_saran_typo threshold (<= 2)
  for (const name of knownNames) {
    const dist = levenshteinDistance(target, name);
    if (dist > 0 && dist < minDistance) {
      minDistance = dist;
      best = name;
    }
  }
  return best;
}

function buildDiaryEntry(
  file: string,
  line: number,
  column: number,
  severity: 'KIAMAT SINTAKSIS' | 'KIAMAT SISTEM',
  message: string,
  hint: string,
  timestamp = 1775371540
): string {
  return [
    `=== [WAKTU KIAMAT: ${timestamp}] ===`,
    `[${file}: Baris ${line}:${column}] ${severity}: ${message}`,
    `   Saran: ${hint}`,
    `====================================`,
  ].join('\n');
}

function stripComment(rawLine: string): string {
  let inQuotes = false;
  let quoteChar = '';
  for (let i = 0; i < rawLine.length; i++) {
    const ch = rawLine[i];
    if ((ch === '"' || ch === "'") && rawLine[i - 1] !== '\\') {
      if (!inQuotes) {
        inQuotes = true;
        quoteChar = ch;
      } else if (ch === quoteChar) {
        inQuotes = false;
      }
    }
    if (!inQuotes && ch === '^' && rawLine[i + 1] === '^') {
      return rawLine.slice(0, i).trim();
    }
  }
  return rawLine.trim();
}

function checkBalancedParens(line: string): { balanced: boolean; fnName: string | null } {
  let inQuotes = false;
  let quoteChar = '';
  let depth = 0;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if ((ch === '"' || ch === "'") && line[i - 1] !== '\\') {
      if (!inQuotes) {
        inQuotes = true;
        quoteChar = ch;
      } else if (ch === quoteChar) {
        inQuotes = false;
      }
    } else if (!inQuotes) {
      if (ch === '(') depth++;
      if (ch === ')') depth--;
      if (depth < 0) {
        return { balanced: false, fnName: null };
      }
    }
  }
  if (depth !== 0) {
    const callMatch = line.match(/([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/);
    return { balanced: false, fnName: callMatch ? callMatch[1] : null };
  }
  return { balanced: true, fnName: null };
}

function splitTopLevel(expr: string, separator: string): string[] {
  const parts: string[] = [];
  let current = '';
  let inQuotes = false;
  let quoteChar = '';
  let depth = 0;

  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if ((ch === '"' || ch === "'") && expr[i - 1] !== '\\') {
      if (!inQuotes) {
        inQuotes = true;
        quoteChar = ch;
      } else if (ch === quoteChar) {
        inQuotes = false;
      }
    }
    if (!inQuotes) {
      if (ch === '(' || ch === '[' || ch === '{') depth++;
      if (ch === ')' || ch === ']' || ch === '}') depth--;
      if (depth === 0 && expr.slice(i, i + separator.length) === separator) {
        parts.push(current.trim());
        current = '';
        i += separator.length - 1;
        continue;
      }
    }
    current += ch;
  }
  if (current.trim().length > 0) parts.push(current.trim());
  return parts;
}

interface ArrowFunctionDef {
  params: string[];
  bodyExpr: string;
}

export function runUnulSnippet(source: string, fileName = 'main.unul'): UnulRunResult {
  const lines = source.split('\n');
  const output: string[] = [];
  const diagnostics: KiamatDiagnostic[] = [];
  const variables: Record<string, { value: string; immutable: boolean; type: string }> = {};
  const historyStack: Record<string, { value: string; type: string }[]> = {};
  const arrowFunctions: Record<string, ArrowFunctionDef> = {};
  const pragmas: string[] = [];
  let shieldedByTabu = false;

  const pushError = (
    line: number,
    column: number,
    message: string,
    hint: string,
    severity: 'KIAMAT SINTAKSIS' | 'KIAMAT SISTEM' = 'KIAMAT SINTAKSIS'
  ) => {
    diagnostics.push({
      severity,
      file: fileName,
      line,
      column,
      message,
      hint,
      diaryEntry: buildDiaryEntry(fileName, line, column, severity, message, hint),
    });
  };

  // Phase 1: Structural block & harapkan_token parenthesis validation (matching enki_parser.c)
  const openBlocks: { keyword: string; line: number }[] = [];
  let hasCoba = false;
  let hasTabuOrTebus = false;
  let cobaLine = 0;

  for (let idx = 0; idx < lines.length; idx++) {
    const lineNum = idx + 1;
    const line = stripComment(lines[idx]);
    if (!line) continue;

    // harapkan_token(p, TOKEN_KURUNG_TUTUP, ...) check
    const parenCheck = checkBalancedParens(line);
    if (!parenCheck.balanced) {
      const fnHint = parenCheck.fnName
        ? `Pemanggilan fungsi '${parenCheck.fnName}' kehilangan tanda kurung tutup ')'.\nSOLUSI: Pastikan setiap fungsi ditutup dengan benar. Contoh: ${parenCheck.fnName}()`
        : `Operasi dalam kurung kehilangan kurung tutup ')'.\nSOLUSI: Pastikan jumlah kurung buka '(' dan tutup ')' seimbang.`;
      pushError(lineNum, 1, 'Hukum Tata Bahasa Dilanggar!', fnHint);
      return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
    }

    if (/^(jika|siklus|effort|jadwal|ciptakan\s+fungsi|cocokkan)\b/.test(line)) {
      if (!/\bmaka\b/.test(line)) {
        const kw = line.split(/\s+/)[0];
        pushError(
          lineNum,
          1,
          `Struktur '${kw}' kehilangan gerbang 'maka'!`,
          `Blok perintah '${kw}' WAJIB dibuka dengan kata kunci 'maka' dan ditutup dengan 'putus'.`
        );
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      openBlocks.push({ keyword: line.split(/\s+/)[0], line: lineNum });
    } else if (/^kasus\b/.test(line)) {
      if (!/\bmaka\b/.test(line)) {
        pushError(
          lineNum,
          1,
          "Struktur cocokkan cacat!",
          "Harap gunakan 'kasus [nilai] maka', 'lain maka', dan akhiri setiap blok dengan 'putus'."
        );
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      openBlocks.push({ keyword: 'kasus', line: lineNum });
    } else if (/^lain\b/.test(line)) {
      if (!/\bmaka\b/.test(line)) {
        pushError(
          lineNum,
          1,
          "Pelanggaran Tata Bahasa Blok!",
          "Kata 'lain' sebagai pembuka blok perintah WAJIB diikuti oleh kata 'maka'."
        );
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
    } else if (line === 'putus') {
      if (openBlocks.length > 0) {
        openBlocks.pop();
      }
    } else if (line === 'coba' || line === 'coba maka') {
      hasCoba = true;
      hasTabuOrTebus = false;
      cobaLine = lineNum;
    } else if (
      line === 'tabu' ||
      line === 'tebus' ||
      line === 'tebus maka' ||
      /^tabu\b/.test(line)
    ) {
      if (!hasCoba) {
        pushError(
          lineNum,
          1,
          "Kata kunci Hukum Tabu ditemukan berdiri sendiri!",
          "Gunakan 'tabu' atau 'tebus' hanya di dalam blok 'coba ... pasrah'."
        );
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      hasTabuOrTebus = true;
    } else if (line === 'pasrah') {
      if (hasCoba && !hasTabuOrTebus) {
        pushError(
          cobaLine,
          1,
          "Blok 'coba' tidak berguna karena tidak memiliki 'tabu' ataupun 'tebus'!",
          "Tambahkan blok 'tabu' untuk menangkap Kiamat, lalu akhiri dengan 'pasrah'."
        );
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      hasCoba = false;
    }
  }

  if (openBlocks.length > 0) {
    const unclosed = openBlocks[openBlocks.length - 1];
    pushError(
      unclosed.line,
      1,
      `Hukum Karma kehilangan ujung ('putus')!`,
      `Blok '${unclosed.keyword}' yang dibuka pada baris ${unclosed.line} WAJIB diakhiri dengan kata kunci 'putus'.`
    );
    return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
  }

  // Interpolate "{var}" placeholders inside string literals
  const interpolateString = (rawText: string): string => {
    return rawText.replace(/\{([a-zA-Z_][a-zA-Z0-9_]*)\}/g, (full, varName: string) => {
      if (variables[varName]) {
        return variables[varName].value;
      }
      return full;
    });
  };

  // Expression evaluator helper (supports optional local scope for arrow functions)
  const evalExpr = (
    raw: string,
    lineNum: number,
    inCoba: boolean,
    localScope: Record<string, { val: string; type: string }> = {}
  ): { val: string; type: string; tripped?: boolean } => {
    const expr = raw.trim();

    if (expr === 'hampa' || expr === 'kosong' || expr === 'NULL') {
      return { val: 'hampa', type: 'ENKI_KOSONG' };
    }

    // String literal (with "{var}" interpolation)
    if (
      (expr.startsWith('"') && expr.endsWith('"') && splitTopLevel(expr, '+').length === 1) ||
      (expr.startsWith("'") && expr.endsWith("'") && splitTopLevel(expr, '+').length === 1)
    ) {
      const unescaped = expr.slice(1, -1).replace(/\\n/g, '\n');
      return { val: interpolateString(unescaped), type: 'ENKI_TEKS' };
    }

    // Number literal
    if (/^-?\d+(\.\d+)?$/.test(expr)) {
      return { val: expr, type: 'ENKI_ANGKA' };
    }

    // Non-duality negation check: bukan hampa
    if (/^bukan\s+/.test(expr)) {
      const innerRaw = expr.replace(/^bukan\s+/, '').trim();
      const inner = evalExpr(innerRaw, lineNum, inCoba, localScope);
      if (inner.tripped) return inner;
      if (inner.type === 'ENKI_KOSONG' || inner.val === 'hampa') {
        if (inCoba) {
          shieldedByTabu = true;
          return { val: '', type: 'ENKI_KOSONG', tripped: true };
        }
        pushError(
          lineNum,
          1,
          'Pelanggaran Non-Dualitas pada ENKI_KOSONG!',
          "Operator 'bukan' tidak dapat menegasikan wujud kosong ('hampa'). Gunakan pemeriksaan eksplisit '== hampa', fungsi 'ku()', atau blok 'coba ... tabu ... pasrah'."
        );
        return { val: '', type: 'ENKI_KOSONG', tripped: true };
      }
      const truthy = inner.val !== '0' && inner.val !== '';
      return { val: truthy ? '0' : '1', type: 'ENKI_ANGKA' };
    }

    // Function calls (built-in and user-defined arrow functions)
    const fnMatch = expr.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\(([\s\S]*)\)$/);
    if (fnMatch) {
      const fnName = fnMatch[1];
      const argsRaw = fnMatch[2].trim();
      const args = argsRaw ? splitTopLevel(argsRaw, ',') : [];

      // User-defined arrow function invocation
      if (arrowFunctions[fnName]) {
        const def = arrowFunctions[fnName];
        const callScope: Record<string, { val: string; type: string }> = { ...localScope };
        for (let p = 0; p < def.params.length; p++) {
          const argEval = args[p]
            ? evalExpr(args[p], lineNum, inCoba, localScope)
            : { val: 'hampa', type: 'ENKI_KOSONG' };
          if (argEval.tripped) return argEval;
          callScope[def.params[p]] = { val: argEval.val, type: argEval.type };
        }
        return evalExpr(def.bodyExpr, lineNum, inCoba, callScope);
      }

      if (fnName === 'ko') {
        if (!pragmas.includes('untuk array.dinamis')) {
          if (inCoba) {
            shieldedByTabu = true;
            return { val: '', type: 'ENKI_KOSONG', tripped: true };
          }
          pushError(
            lineNum,
            1,
            'Sihir Array Tertidur!',
            "Fungsi array dinamis ko() membutuhkan pragma 'untuk array.dinamis' di bagian atas kitab."
          );
          return { val: '', type: 'ENKI_KOSONG', tripped: true };
        }
        const evaluated = args.map((a) => evalExpr(a, lineNum, inCoba, localScope).val);
        return { val: `[${evaluated.map((v) => `"${v}"`).join(', ')}]`, type: 'ENKI_ARRAY' };
      }

      if (fnName === 'ku') {
        if (!pragmas.includes('untuk array.statis')) {
          if (inCoba) {
            shieldedByTabu = true;
            return { val: '', type: 'ENKI_KOSONG', tripped: true };
          }
          pushError(
            lineNum,
            1,
            'Sihir Array Tertidur!',
            "Fungsi array statis / pelacak kunci ku() membutuhkan pragma 'untuk array.statis' (Arena 5 MB)."
          );
          return { val: '', type: 'ENKI_KOSONG', tripped: true };
        }
        const evaluated = args.map((a) => evalExpr(a, lineNum, inCoba, localScope).val);
        return { val: `[${evaluated.join(', ')}]`, type: 'ENKI_ARRAY' };
      }

      if (fnName === 'ambil') {
        if (args.length < 1) {
          if (inCoba) {
            shieldedByTabu = true;
            return { val: '', type: 'ENKI_KOSONG', tripped: true };
          }
          pushError(
            lineNum,
            1,
            'Dosa Jaringan!',
            'Fungsi ambil() butuh argumen Tautan. Contoh: ambil("https://api.urantia.com")'
          );
          return { val: '', type: 'ENKI_KOSONG', tripped: true };
        }
        const urlObj = evalExpr(args[0], lineNum, inCoba, localScope);
        if (urlObj.tripped) return urlObj;
        if (urlObj.type !== 'ENKI_TEKS' || !POSIX_URL_REGEX.test(urlObj.val)) {
          if (inCoba) {
            shieldedByTabu = true;
            return { val: '', type: 'ENKI_KOSONG', tripped: true };
          }
          pushError(
            lineNum,
            1,
            'Tautan Dimensi Tidak Sah!',
            'Argumen yang diberikan bukan Tautan (URL) yang sah.\nPastikan menggunakan format: http:// atau https:// (divalidasi oleh regex.h POSIX C).'
          );
          return { val: '', type: 'ENKI_KOSONG', tripped: true };
        }
        return { val: `[HTTP GET 200] ${urlObj.val}`, type: 'ENKI_TEKS' };
      }

      if (fnName === 'setor') {
        if (args.length < 2) {
          if (inCoba) {
            shieldedByTabu = true;
            return { val: '', type: 'ENKI_KOSONG', tripped: true };
          }
          pushError(
            lineNum,
            1,
            'Dosa Jaringan!',
            'Fungsi setor() butuh 2 argumen! Contoh: setor("https://api.urantia.com", data)'
          );
          return { val: '', type: 'ENKI_KOSONG', tripped: true };
        }
        const urlObj = evalExpr(args[0], lineNum, inCoba, localScope);
        const dataObj = evalExpr(args[1], lineNum, inCoba, localScope);
        if (urlObj.tripped || dataObj.tripped) return { val: '', type: 'ENKI_KOSONG', tripped: true };
        if (urlObj.type !== 'ENKI_TEKS' || !POSIX_URL_REGEX.test(urlObj.val)) {
          if (inCoba) {
            shieldedByTabu = true;
            return { val: '', type: 'ENKI_KOSONG', tripped: true };
          }
          pushError(
            lineNum,
            1,
            'Tautan Dimensi Tidak Sah!',
            'Argumen PERTAMA pada setor() harus berupa Tautan (URL) yang sah (http:// atau https://).\nUntuk menyimpan ke objek lokal atau berkas .imah, gunakan tanam_imah() atau ekspor().'
          );
          return { val: '', type: 'ENKI_KOSONG', tripped: true };
        }
        return { val: `[HTTP POST 200] ${urlObj.val}`, type: 'ENKI_TEKS' };
      }

      if (fnName === 'huruf_besar') {
        if (args.length === 0) {
          pushError(
            lineNum,
            1,
            'Fungsi kehilangan objek sasaran!',
            "Fungsi huruf_besar/kecil membutuhkan teks di dalamnya, atau dialiri data dari pipa '|>'."
          );
          return { val: '', type: 'ENKI_KOSONG', tripped: true };
        }
        const inner = evalExpr(args[0], lineNum, inCoba, localScope);
        if (inner.tripped) return inner;
        return { val: inner.val.toUpperCase(), type: 'ENKI_TEKS' };
      }

      if (fnName === 'huruf_kecil') {
        if (args.length === 0) {
          pushError(
            lineNum,
            1,
            'Fungsi kehilangan objek sasaran!',
            "Fungsi huruf_besar/kecil membutuhkan teks di dalamnya, atau dialiri data dari pipa '|>'."
          );
          return { val: '', type: 'ENKI_KOSONG', tripped: true };
        }
        const inner = evalExpr(args[0], lineNum, inCoba, localScope);
        if (inner.tripped) return inner;
        return { val: inner.val.toLowerCase(), type: 'ENKI_TEKS' };
      }

      if (fnName === 'udang') {
        if (args.length === 0) {
          pushError(
            lineNum,
            1,
            'Sihir sandi udang butuh teks!',
            'Contoh: udang("halo") -> "olah"'
          );
          return { val: '', type: 'ENKI_KOSONG', tripped: true };
        }
        const inner = evalExpr(args[0], lineNum, inCoba, localScope);
        if (inner.tripped) return inner;
        return { val: inner.val.split('').reverse().join(''), type: 'ENKI_TEKS' };
      }

      if (fnName === 'ke_hex') {
        if (args.length === 0) {
          pushError(
            lineNum,
            1,
            'Fungsi ke_hex() butuh angka!',
            'Contoh: ke_hex(255) -> "0xFF"'
          );
          return { val: '', type: 'ENKI_KOSONG', tripped: true };
        }
        const inner = evalExpr(args[0], lineNum, inCoba, localScope);
        if (inner.tripped) return inner;
        const num = Number(inner.val);
        return { val: '0x' + Math.trunc(num).toString(16).toUpperCase(), type: 'ENKI_TEKS' };
      }

      if (fnName === 'ke_biner') {
        const inner = evalExpr(args[0] ?? '0', lineNum, inCoba, localScope);
        const num = Number(inner.val);
        return { val: '0b' + Math.trunc(num).toString(2), type: 'ENKI_TEKS' };
      }

      if (fnName === 'panjang') {
        const inner = evalExpr(args[0] ?? '""', lineNum, inCoba, localScope);
        return { val: String(inner.val.length), type: 'ENKI_ANGKA' };
      }
    }

    // String concatenation or addition (+)
    const addParts = splitTopLevel(expr, '+');
    if (addParts.length > 1) {
      const evaluated = addParts.map((p) => evalExpr(p, lineNum, inCoba, localScope));
      if (evaluated.some((e) => e.tripped)) return { val: '', type: 'ENKI_KOSONG', tripped: true };
      const allNums = evaluated.every((e) => e.type === 'ENKI_ANGKA');
      if (allNums) {
        const sum = evaluated.reduce((acc, item) => acc + Number(item.val), 0);
        return { val: String(sum), type: 'ENKI_ANGKA' };
      }
      return { val: evaluated.map((e) => e.val).join(''), type: 'ENKI_TEKS' };
    }

    // Subtraction (-) when binary
    const subParts = splitTopLevel(expr, ' - ');
    if (subParts.length === 2) {
      const left = evalExpr(subParts[0], lineNum, inCoba, localScope);
      const right = evalExpr(subParts[1], lineNum, inCoba, localScope);
      if (left.tripped || right.tripped) return { val: '', type: 'ENKI_KOSONG', tripped: true };
      return { val: String(Number(left.val) - Number(right.val)), type: 'ENKI_ANGKA' };
    }

    // Floor division (//)
    const floorDivParts = splitTopLevel(expr, '//');
    if (floorDivParts.length === 2) {
      const left = evalExpr(floorDivParts[0], lineNum, inCoba, localScope);
      const right = evalExpr(floorDivParts[1], lineNum, inCoba, localScope);
      if (left.tripped || right.tripped) return { val: '', type: 'ENKI_KOSONG', tripped: true };
      const rNum = Number(right.val);
      if (Math.abs(rNum) < 1e-7) {
        if (inCoba) {
          shieldedByTabu = true;
          return { val: '', type: 'ENKI_KOSONG', tripped: true };
        }
        pushError(
          lineNum,
          1,
          'Kehancuran Dimensi!',
          'Pembagian dengan nol (0) dilarang oleh Hukum Enlil! Gunakan blok coba ... tabu ... pasrah untuk menangkap kiamat.'
        );
        return { val: '', type: 'ENKI_KOSONG', tripped: true };
      }
      return { val: String(Math.floor(Number(left.val) / rNum)), type: 'ENKI_ANGKA' };
    }

    // Division (/) -> Hukum Enlil check!
    const divParts = splitTopLevel(expr, '/');
    if (divParts.length === 2) {
      const left = evalExpr(divParts[0], lineNum, inCoba, localScope);
      const right = evalExpr(divParts[1], lineNum, inCoba, localScope);
      if (left.tripped || right.tripped) return { val: '', type: 'ENKI_KOSONG', tripped: true };
      const rNum = Number(right.val);
      if (Math.abs(rNum) < 1e-7) {
        if (inCoba) {
          shieldedByTabu = true;
          return { val: '', type: 'ENKI_KOSONG', tripped: true };
        }
        pushError(
          lineNum,
          1,
          'Kehancuran Dimensi!',
          'Pembagian dengan nol (0) dilarang oleh Hukum Enlil! Gunakan blok coba ... tabu ... pasrah untuk menangkap kiamat.'
        );
        return { val: '', type: 'ENKI_KOSONG', tripped: true };
      }
      return { val: String(Number(left.val) / rNum), type: 'ENKI_ANGKA' };
    }

    // Multiplication (*)
    const mulParts = splitTopLevel(expr, '*');
    if (mulParts.length === 2) {
      const left = evalExpr(mulParts[0], lineNum, inCoba, localScope);
      const right = evalExpr(mulParts[1], lineNum, inCoba, localScope);
      if (left.tripped || right.tripped) return { val: '', type: 'ENKI_KOSONG', tripped: true };
      return { val: String(Number(left.val) * Number(right.val)), type: 'ENKI_ANGKA' };
    }

    // Local scope lookup (arrow function parameters)
    if (/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(expr) && localScope[expr]) {
      return { val: localScope[expr].val, type: localScope[expr].type };
    }

    // Variable lookup + fuzzy typo suggestion (cari_saran_typo)
    if (/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(expr)) {
      if (variables[expr]) {
        return { val: variables[expr].value, type: variables[expr].type };
      }
      if (inCoba) {
        shieldedByTabu = true;
        return { val: '', type: 'ENKI_KOSONG', tripped: true };
      }
      const suggestion = findTypoSuggestion(expr, Object.keys(variables));
      if (suggestion) {
        pushError(
          lineNum,
          1,
          `Variabel '${expr}' tidak ditemukan. Apakah maksud Anda '${suggestion}'?`,
          'Pastikan Anda mengetik nama variabel dengan benar tanpa salah eja.'
        );
      } else {
        pushError(
          lineNum,
          1,
          `Variabel '${expr}' belum diciptakan di realita ini. Coba periksa kembali apakah anda menuliskannya kurang/kelebihan tanda kutip.`,
          '1. Jika Anda bermaksud mencetak teks/kalimat, pastikan Anda mengapitnya dengan tanda kutip ganda (").\n   Contoh: ketik("Halo Dunia")\n2. Jika ini variabel, deklarasikan dahulu dengan takdir.soft atau takdir.hard.'
        );
      }
      return { val: '', type: 'ENKI_KOSONG', tripped: true };
    }

    return { val: expr, type: 'ENKI_TEKS' };
  };

  // Phase 2: Line-by-line execution with coba/tabu/pasrah support
  let mode: 'normal' | 'coba' | 'coba_skip' | 'tabu_active' | 'tabu_skip' = 'normal';

  for (let idx = 0; idx < lines.length; idx++) {
    const lineNum = idx + 1;
    const line = stripComment(lines[idx]);
    if (!line || line === 'datang') continue;
    if (line === 'pergi') break;

    if (line === 'coba' || line === 'coba maka') {
      mode = 'coba';
      continue;
    }
    if (line === 'tabu' || /^tabu\b/.test(line)) {
      mode = mode === 'coba_skip' ? 'tabu_active' : 'tabu_skip';
      continue;
    }
    if (line === 'tebus' || line === 'tebus maka') {
      mode = 'normal';
      continue;
    }
    if (line === 'pasrah') {
      mode = 'normal';
      continue;
    }

    if (mode === 'coba_skip' || mode === 'tabu_skip') continue;

    // Pragmas
    if (
      line === 'untuk array.dinamis' ||
      line === 'untuk array.statis' ||
      line === 'butuh .anu'
    ) {
      if (!pragmas.includes(line)) pragmas.push(line);
      continue;
    }

    // Time Machine Undo: balikan <var> or balikan(<var>)
    const balikanMatch = line.match(/^balikan(?:\s+|\s*\(\s*)([a-zA-Z_][a-zA-Z0-9_]*)\s*\)?$/);
    if (balikanMatch) {
      const targetVar = balikanMatch[1];
      const existing = variables[targetVar];
      if (!existing) {
        if (mode === 'coba') {
          mode = 'coba_skip';
          shieldedByTabu = true;
          continue;
        }
        pushError(
          lineNum,
          1,
          `Mesin Waktu gagal: variabel '${targetVar}' tidak ditemukan!`,
          "Deklarasikan variabel dengan 'takdir.soft' sebelum memanggil 'balikan'."
        );
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      if (existing.immutable) {
        if (mode === 'coba') {
          mode = 'coba_skip';
          shieldedByTabu = true;
          continue;
        }
        pushError(
          lineNum,
          1,
          'Hukum Takdir Dilanggar!',
          `Variabel abadi '${targetVar}' (takdir.hard) tidak memiliki riwayat mutasi untuk dibalikkan.`
        );
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      const stack = historyStack[targetVar];
      if (stack && stack.length > 0) {
        const prev = stack.pop()!;
        variables[targetVar] = { value: prev.value, immutable: false, type: prev.type };
      }
      continue;
    }

    // Manual memory release: pasrah(<var>)
    const pasrahVarMatch = line.match(/^pasrah\s*\(\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*\)$/);
    if (pasrahVarMatch) {
      const targetVar = pasrahVarMatch[1];
      delete variables[targetVar];
      delete historyStack[targetVar];
      delete arrowFunctions[targetVar];
      continue;
    }

    // Sowan dimension law check
    const sowanMatch = line.match(/^sowan\s+["']?([^"'\s]+)["']?/);
    if (sowanMatch) {
      const target = sowanMatch[1];
      if (target.endsWith('.unul')) {
        if (mode === 'coba') {
          mode = 'coba_skip';
          shieldedByTabu = true;
          continue;
        }
        pushError(
          lineNum,
          1,
          `Pustaka '${target}' DITOLAK!`,
          `PERINGATAN DIMENSI:\nSesuai Hukum Dasar UNUL, perintah 'sowan' HANYA untuk pustaka (.unll).\nEkstensi '.unul' tidak diizinkan di jalur ini.\nSOLUSI: Gunakan 'baca()' jika ingin mengambil data.\nContoh: takdir.soft data = baca("${target}")`
        );
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      if (!target.endsWith('.unll') && !['gui', 'tui', 'matematika'].includes(target)) {
        if (mode === 'coba') {
          mode = 'coba_skip';
          shieldedByTabu = true;
          continue;
        }
        pushError(
          lineNum,
          1,
          `Pustaka '${target}' tidak ditemukan di alam manapun!`,
          `Radar UNUL sudah menyisir lokasi berikut:\n1. Folder Lokal (./)\n2. Folder Pustaka Aplikasi (./lib/)\n3. Jalur Sistem (/usr/lib/unul/ atau /opt/unul/lib/)\n4. Jalur User (~/.unul/lib/)\n5. Jalur Lokal User (~/.local/lib/unul/)\nHasil: NIHIL. Pastikan file .unll ada atau gunakan 'cari()' untuk melacak koordinatnya.`
        );
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      output.push(`[sowan] Pustaka '${target}' berhasil dimuat ke RAM Enki.`);
      continue;
    }

    // Flow pipe operator (|>)
    if (line.includes('|>')) {
      const stages = splitTopLevel(line, '|>');
      let piped = evalExpr(stages[0], lineNum, mode === 'coba');
      if (piped.tripped) {
        if (mode === 'coba') {
          mode = 'coba_skip';
          continue;
        }
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      for (let s = 1; s < stages.length; s++) {
        const stage = stages[s].trim();
        if (stage === 'huruf_besar()') {
          piped = { val: piped.val.toUpperCase(), type: 'ENKI_TEKS' };
        } else if (stage === 'huruf_kecil()') {
          piped = { val: piped.val.toLowerCase(), type: 'ENKI_TEKS' };
        } else if (stage === 'udang()') {
          piped = { val: piped.val.split('').reverse().join(''), type: 'ENKI_TEKS' };
        } else if (stage === 'ketik()' || stage === 'sabda()') {
          output.push(piped.val);
        } else {
          pushError(
            lineNum,
            1,
            "Tujuan Pipa Aliran '|>' wajib berupa fungsi!",
            `Tahap '${stage}' tidak dikenali sebagai fungsi penerima pipa.`
          );
          return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
        }
      }
      continue;
    }

    // Arrow function declaration: takdir.soft nama = (x, y) => ekspresi
    const arrowDeclMatch = line.match(
      /^(takdir\.soft|takdir\.hard)\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*\(([^)]*)\)\s*=>\s*([\s\S]+)$/
    );
    if (arrowDeclMatch) {
      const kind = arrowDeclMatch[1];
      const name = arrowDeclMatch[2];
      const params = arrowDeclMatch[3]
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean);
      const bodyExpr = arrowDeclMatch[4].trim();
      arrowFunctions[name] = { params, bodyExpr };
      variables[name] = {
        value: `<fungsi_panah(${params.join(', ')})>`,
        immutable: kind === 'takdir.hard',
        type: 'AST_FUNGSI_PANAH',
      };
      continue;
    }

    // Variable declarations: takdir.soft / takdir.hard
    const declMatch = line.match(/^(takdir\.soft|takdir\.hard)\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*([\s\S]+)$/);
    if (declMatch) {
      const kind = declMatch[1];
      const name = declMatch[2];
      const rhs = evalExpr(declMatch[3], lineNum, mode === 'coba');
      if (rhs.tripped) {
        if (mode === 'coba') {
          mode = 'coba_skip';
          continue;
        }
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      variables[name] = {
        value: rhs.val,
        immutable: kind === 'takdir.hard',
        type: rhs.type,
      };
      historyStack[name] = [];
      continue;
    }

    // Variable mutation check (takdir.hard enforcement + history push for balikan)
    const assignMatch = line.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*([\s\S]+)$/);
    if (assignMatch && !line.startsWith('ketik(') && !line.startsWith('sabda(')) {
      const name = assignMatch[1];
      const existing = variables[name];
      if (existing && existing.immutable) {
        if (mode === 'coba') {
          mode = 'coba_skip';
          shieldedByTabu = true;
          continue;
        }
        pushError(
          lineNum,
          1,
          'Hukum Takdir Dilanggar!',
          `Variabel abadi '${name}' dideklarasikan dengan 'takdir.hard' dan tidak bisa diubah. Gunakan 'takdir.soft' jika nilainya perlu dimutasi.`
        );
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      const rhs = evalExpr(assignMatch[2], lineNum, mode === 'coba');
      if (rhs.tripped) {
        if (mode === 'coba') {
          mode = 'coba_skip';
          continue;
        }
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      if (existing) {
        if (!historyStack[name]) historyStack[name] = [];
        historyStack[name].push({ value: existing.value, type: existing.type });
      }
      variables[name] = {
        value: rhs.val,
        immutable: false,
        type: rhs.type,
      };
      continue;
    }

    // ketik(...) or sabda(...) statement
    const ketikMatch = line.match(/^(?:ketik|sabda)\(([\s\S]*)\)$/);
    if (ketikMatch) {
      const evaluated = evalExpr(ketikMatch[1], lineNum, mode === 'coba');
      if (evaluated.tripped) {
        if (mode === 'coba') {
          mode = 'coba_skip';
          continue;
        }
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      output.push(evaluated.val);
      continue;
    }

    // Standalone built-in / network call statement (e.g., setor(...), ambil(...))
    if (/^[a-zA-Z_][a-zA-Z0-9_]*\([\s\S]*\)$/.test(line)) {
      const evaluated = evalExpr(line, lineNum, mode === 'coba');
      if (evaluated.tripped) {
        if (mode === 'coba') {
          mode = 'coba_skip';
          continue;
        }
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      if (evaluated.val) {
        output.push(evaluated.val);
      }
      continue;
    }
  }

  return {
    success: diagnostics.length === 0,
    output,
    diagnostics,
    variables,
    pragmas,
    shieldedByTabu,
  };
}

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  findTypoSuggestion,
  levenshteinDistance,
  runUnulSnippet,
  UNUL_SANDBOX_SAMPLES,
} from './unul-engine';

test('levenshtein and fuzzy variable typo suggestion match Enki C behavior', () => {
  assert.equal(levenshteinDistance('penguna_utama', 'pengguna_utama'), 1);
  assert.equal(
    findTypoSuggestion('penguna_utama', ['skor', 'pengguna_utama', 'energi']),
    'pengguna_utama'
  );
  assert.equal(findTypoSuggestion('sama_sekali_beda', ['skor', 'energi']), null);
});

test('valid pipe and takdir snippet executes cleanly', () => {
  const sample = UNUL_SANDBOX_SAMPLES.find((s) => s.id === 'pipa-dasar');
  assert.ok(sample);
  const res = runUnulSnippet(sample.code);
  assert.equal(res.success, true);
  assert.equal(res.diagnostics.length, 0);
  assert.deepEqual(res.output, [
    'Selamat datang di Enki Engine',
    'HALO DUNIA UNUL',
    'lunu ainud olah',
    'Hex 255 = 0xFF',
  ]);
});

test('sowan on .unul file triggers Peringatan Dimensi Kiamat hint', () => {
  const res = runUnulSnippet(`datang\nsowan "pustaka.unul"\npergi`);
  assert.equal(res.success, false);
  assert.equal(res.diagnostics.length, 1);
  assert.match(res.diagnostics[0].message, /DITOLAK/);
  assert.match(res.diagnostics[0].hint, /\.unll/);
  assert.match(res.diagnostics[0].diaryEntry, /WAKTU KIAMAT/);
});

test('division by zero triggers Hukum Enlil unless shielded by coba/tabu', () => {
  const unshielded = runUnulSnippet(`datang\nketik(10 / 0)\npergi`);
  assert.equal(unshielded.success, false);
  assert.match(unshielded.diagnostics[0].hint, /Hukum Enlil/);

  const shielded = runUnulSnippet(`datang\ncoba\nketik(10 / 0)\ntabu\nketik("Aman")\npasrah\npergi`);
  assert.equal(shielded.success, true);
  assert.equal(shielded.shieldedByTabu, true);
  assert.deepEqual(shielded.output, ['Aman']);
});

test('mutating takdir.hard triggers Hukum Takdir Dilanggar', () => {
  const res = runUnulSnippet(`datang\ntakdir.hard X = 1\nX = 2\npergi`);
  assert.equal(res.success, false);
  assert.match(res.diagnostics[0].message, /Hukum Takdir Dilanggar/);
});

test('calling ko() without untuk array.dinamis triggers Sihir Array Tertidur', () => {
  const failRes = runUnulSnippet(`datang\ntakdir.soft a = ko("x", "y")\npergi`);
  assert.equal(failRes.success, false);
  assert.match(failRes.diagnostics[0].message, /Sihir Array Tertidur/);

  const okRes = runUnulSnippet(`datang\nuntuk array.dinamis\ntakdir.soft a = ko("x", "y")\nketik(a)\npergi`);
  assert.equal(okRes.success, true);
  assert.deepEqual(okRes.output, ['["x", "y"]']);
});

test('missing putus triggers parser Kiamat diagnostic', () => {
  const res = runUnulSnippet(`datang\njika 5 > 1 maka\nketik("Halo")\npergi`);
  assert.equal(res.success, false);
  assert.match(res.diagnostics[0].message, /putus/);
});

test('arrow function (=>), string interpolation ("{var}"), and balikan undo work accurately', () => {
  const sample = UNUL_SANDBOX_SAMPLES.find((s) => s.id === 'panah-balikan');
  assert.ok(sample);
  const res = runUnulSnippet(sample.code);
  assert.equal(res.success, true);
  assert.deepEqual(res.output, [
    'Halo LinuxDNC, hasil panah = 100',
    'Status setelah balikan = Mati',
  ]);
});

test('POSIX URL regex guard in setor() and ambil() rejects non-URL targets', () => {
  const failRes = runUnulSnippet(`datang\nsetor("tugas_lokal", "data")\npergi`);
  assert.equal(failRes.success, false);
  assert.match(failRes.diagnostics[0].message, /Tautan Dimensi Tidak Sah/);

  const okRes = runUnulSnippet(`datang\nambil("https://api.urantia.id/v1")\npergi`);
  assert.equal(okRes.success, true);
  assert.match(okRes.output[0], /HTTP GET 200/);
});

test('harapkan_token parenthesis guard catches unclosed function calls', () => {
  const res = runUnulSnippet(`datang\nketik("Halo DUFS"\npergi`);
  assert.equal(res.success, false);
  assert.match(res.diagnostics[0].message, /Hukum Tata Bahasa Dilanggar/);
  assert.match(res.diagnostics[0].hint, /kurung tutup/);
});

test('coba/tabu/tebus/pasrah executes tebus cleanup block and supports sabda() alias', () => {
  const res = runUnulSnippet(
    `datang\ncoba\n  sabda(10 / 0)\ntabu\n  sabda("tertangkap")\ntebus\n  sabda("pembersihan")\npasrah\npergi`,
    'tebus.unul'
  );
  assert.equal(res.success, true);
  assert.equal(res.shieldedByTabu, true);
  assert.deepEqual(res.output, ['tertangkap', 'pembersihan']);
});

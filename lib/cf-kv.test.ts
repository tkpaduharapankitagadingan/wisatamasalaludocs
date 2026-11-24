import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildChatCacheKey,
  buildImageCacheKey,
  clearMemoryKvFallback,
  computeSnippetShortId,
  getCachedChatResponse,
  getCachedImageResponse,
  isValidShortlinkId,
  loadPlaygroundShortlink,
  memoryKvFallback,
  savePlaygroundShortlink,
  setCachedChatResponse,
  setCachedImageResponse,
} from './cf-kv';

test('normalizes and hashes Gemini chat cache keys deterministically', () => {
  const keyA = buildChatCacheKey({
    model: 'gemini-4-hydrogen',
    useSearchGrounding: true,
    message: '  Kenapa   perintah sowan menolak berkas .unul?  ',
    history: [{ role: 'user', text: 'Halo   Arsitek' }],
  });
  const keyB = buildChatCacheKey({
    model: 'GEMINI-4-HYDROGEN',
    useSearchGrounding: true,
    message: 'Kenapa perintah sowan menolak berkas .unul?',
    history: [{ role: 'user', text: 'Halo Arsitek' }],
  });
  const keyDifferentModel = buildChatCacheKey({
    model: 'gemini-3.1-flash-lite',
    useSearchGrounding: false,
    message: 'Kenapa perintah sowan menolak berkas .unul?',
    history: [{ role: 'user', text: 'Halo Arsitek' }],
  });

  assert.equal(keyA, keyB);
  assert.notEqual(keyA, keyDifferentModel);
  assert.ok(keyA.startsWith('ai:chat:v1:'));
});

test('caches and retrieves Gemini chat & image responses via KV store', async () => {
  clearMemoryKvFallback();

  const chatInput = {
    model: 'gemini-4-hydrogen',
    useSearchGrounding: false,
    message: 'Apa perbedaan takdir.soft dan takdir.hard?',
    history: [],
  };

  const beforeHit = await getCachedChatResponse(chatInput, memoryKvFallback);
  assert.equal(beforeHit.hit, null);

  await setCachedChatResponse(
    chatInput,
    {
      text: 'takdir.soft dapat diubah, sedangkan takdir.hard bersifat immutable.',
      model: 'gemini-4-hydrogen',
      grounded: false,
      sources: [],
    },
    memoryKvFallback
  );

  const afterHit = await getCachedChatResponse(chatInput, memoryKvFallback);
  assert.ok(afterHit.hit);
  assert.equal(
    afterHit.hit.text,
    'takdir.soft dapat diubah, sedangkan takdir.hard bersifat immutable.'
  );
  assert.ok(afterHit.hit.cachedAt);

  const imgInput = {
    prompt: '  Diagram Arsitektur Enki Engine  ',
    aspectRatio: '16:9',
  };
  assert.equal(
    buildImageCacheKey(imgInput),
    buildImageCacheKey({ prompt: 'diagram arsitektur enki engine', aspectRatio: '16:9' })
  );

  await setCachedImageResponse(
    imgInput,
    {
      imageUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUA',
      aspectRatio: '16:9',
      caption: 'Arsitektur 5 MB Static Arena',
      model: 'gemini-nano-banana-2.1',
    },
    memoryKvFallback
  );

  const imgHit = await getCachedImageResponse(imgInput, memoryKvFallback);
  assert.ok(imgHit.hit);
  assert.equal(imgHit.hit.aspectRatio, '16:9');
  assert.equal(imgHit.hit.caption, 'Arsitektur 5 MB Static Arena');
});

test('creates and loads deterministic playground shortlinks (/p/abc123xyz)', async () => {
  clearMemoryKvFallback();

  const sampleCode = 'takdir.hard salam = "Rahayu UNUL"\nsabda(salam)';
  const idA = computeSnippetShortId(sampleCode, 'Contoh Salam');
  const idB = computeSnippetShortId(`${sampleCode}\n`, 'Contoh Salam');

  assert.equal(idA, idB);
  assert.equal(isValidShortlinkId(idA), true);
  assert.equal(isValidShortlinkId('bad/id!'), false);

  const { snippet } = await savePlaygroundShortlink(
    {
      code: sampleCode,
      title: 'Contoh Salam',
    },
    memoryKvFallback
  );

  assert.equal(snippet.id, idA);
  assert.equal(snippet.title, 'Contoh Salam');

  const loaded = await loadPlaygroundShortlink(snippet.id, memoryKvFallback);
  assert.ok(loaded.snippet);
  assert.equal(loaded.snippet.code, sampleCode);
  assert.equal(loaded.snippet.title, 'Contoh Salam');

  const missing = await loadPlaygroundShortlink('tidakada99', memoryKvFallback);
  assert.equal(missing.snippet, null);
});

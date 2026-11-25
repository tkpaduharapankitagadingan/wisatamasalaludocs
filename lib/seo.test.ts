import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SITE_URL,
  absoluteUrl,
  buildDocArticleJsonLd,
  buildLlmsFullTxt,
  buildLlmsTxt,
  buildWebAppJsonLd,
  buildWebsiteJsonLd,
  resolveSiteUrl,
} from './seo';
import { UNUL_DOC_PAGES } from './unul-docs-data';

test('resolveSiteUrl defaults to wisatamasalalu.kaca.blog and ignores placeholders', () => {
  assert.equal(resolveSiteUrl({}), DEFAULT_SITE_URL);
  assert.equal(
    resolveSiteUrl({ APP_URL: 'MY_APP_URL', NEXT_PUBLIC_SITE_URL: '' }),
    DEFAULT_SITE_URL
  );
  assert.equal(
    resolveSiteUrl({
      NODE_ENV: 'production',
      APP_URL: 'http://localhost:3000',
    }),
    DEFAULT_SITE_URL
  );
  assert.equal(
    resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: 'https://docs.example.com/' }),
    'https://docs.example.com'
  );
});

test('absoluteUrl builds canonical URLs with and without basePath', () => {
  assert.equal(
    absoluteUrl('/', { NEXT_PUBLIC_SITE_URL: 'https://wisatamasalalu.kaca.blog' }),
    'https://wisatamasalalu.kaca.blog'
  );
  assert.equal(
    absoluteUrl('/docs/pendahuluan', { NEXT_PUBLIC_SITE_URL: 'https://wisatamasalalu.kaca.blog' }),
    'https://wisatamasalalu.kaca.blog/docs/pendahuluan'
  );
  assert.equal(
    absoluteUrl('/docs/pendahuluan', {
      NEXT_PUBLIC_SITE_URL: 'https://wisatamasalalu.github.io',
      NEXT_PUBLIC_BASE_PATH: '/unul',
    }),
    'https://wisatamasalalu.github.io/unul/docs/pendahuluan'
  );
});

test('JSON-LD builders generate valid Schema.org graphs for website, docs, and web apps', () => {
  const siteLd = buildWebsiteJsonLd('https://wisatamasalalu.kaca.blog');
  assert.equal(siteLd['@context'], 'https://schema.org');
  const siteGraph = siteLd['@graph'] as Array<Record<string, unknown>>;
  assert.equal(siteGraph.length, 3);
  assert.equal(siteGraph[0]['@type'], 'Organization');
  assert.equal(siteGraph[1]['@type'], 'WebSite');
  assert.equal(siteGraph[2]['@type'], 'SoftwareSourceCode');

  const docPage = UNUL_DOC_PAGES[0];
  const docLd = buildDocArticleJsonLd(docPage, 'https://wisatamasalalu.kaca.blog');
  const docGraph = docLd['@graph'] as Array<Record<string, unknown>>;
  assert.equal(docGraph[0]['@type'], 'TechArticle');
  assert.equal(docGraph[0].headline, docPage.title);
  assert.equal(docGraph[0].inLanguage, 'id-ID');
  assert.equal(docGraph[1]['@type'], 'BreadcrumbList');

  const appLd = buildWebAppJsonLd(
    {
      name: 'Kiamat Lab',
      description: 'Sandbox UNUL',
      path: '/playground',
    },
    'https://wisatamasalalu.kaca.blog'
  );
  const appGraph = appLd['@graph'] as Array<Record<string, unknown>>;
  assert.equal(appGraph[0]['@type'], 'WebApplication');
  assert.equal(appGraph[0].url, 'https://wisatamasalalu.kaca.blog/playground');
});

test('buildLlmsTxt and buildLlmsFullTxt index all 21 UNUL chapters and builtins', () => {
  const llms = buildLlmsTxt('https://wisatamasalalu.kaca.blog');
  assert.match(llms, /https:\/\/wisatamasalalu\.kaca\.blog\/docs\/pendahuluan/);
  assert.match(llms, /https:\/\/wisatamasalalu\.kaca\.blog\/docs\/arsitektur-dufs/);
  assert.match(llms, /https:\/\/wisatamasalalu\.kaca\.blog\/playground/);

  const full = buildLlmsFullTxt('https://wisatamasalalu.kaca.blog');
  for (const page of UNUL_DOC_PAGES) {
    assert.ok(full.includes(`/docs/${page.slug}`), `Missing doc slug ${page.slug} in llms-full.txt`);
  }
  assert.match(full, /Referensi Lengkap \d+ Fungsi Bawaan UNUL/);
  assert.match(full, /Katalog \d+ Diagnostik Kiamat Presisi/);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  normalizeBasePath,
  parsePortalRoute,
  resolveDeployConfig,
  stripBasePath,
  withBasePath,
} from './deploy-config';

test('auto-detects GitHub Pages when GITHUB_ACTIONS=true', () => {
  const cfg = resolveDeployConfig({
    DEPLOY_TARGET: 'auto',
    GITHUB_ACTIONS: 'true',
    NEXT_PUBLIC_BASE_PATH: 'unul/',
  });
  assert.equal(cfg.target, 'github-pages');
  assert.equal(cfg.isStaticExport, true);
  assert.equal(cfg.trailingSlash, true);
  assert.equal(cfg.basePath, '/unul');
  assert.equal(cfg.aiEnabled, false);
});

test('auto-detects Vercel, Netlify, Cloudflare Pages, Cloudflare Workers CI, and standalone modes', () => {
  assert.equal(resolveDeployConfig({ VERCEL: '1' }).target, 'vercel');
  assert.equal(resolveDeployConfig({ VERCEL: '1' }).aiEnabled, true);
  assert.equal(resolveDeployConfig({ NETLIFY: 'true' }).target, 'netlify');
  assert.equal(resolveDeployConfig({ CF_PAGES: '1' }).target, 'cloudflare');
  assert.equal(resolveDeployConfig({ WORKERS_CI: '1' }).target, 'cloudflare');
  assert.equal(resolveDeployConfig({ WORKERS_CI: '1' }).isStaticExport, false);
  assert.equal(resolveDeployConfig({ WORKERS_CI: '1' }).aiEnabled, true);
  assert.equal(resolveDeployConfig({}).target, 'standalone');
  assert.equal(resolveDeployConfig({}).isStaticExport, false);
});

test('normalizes basePath and parses portal routes accurately', () => {
  assert.equal(normalizeBasePath('/'), '');
  assert.equal(normalizeBasePath('unul/'), '/unul');
  assert.equal(withBasePath('/docs/pendahuluan', '/unul'), '/unul/docs/pendahuluan');
  assert.equal(stripBasePath('/unul/docs/contoh-game-tui-gui/', '/unul'), '/docs/contoh-game-tui-gui');

  assert.deepEqual(parsePortalRoute('/'), { view: 'landing' });
  assert.deepEqual(parsePortalRoute('/docs'), { view: 'docs', slug: 'pendahuluan' });
  assert.deepEqual(parsePortalRoute('/docs/contoh-game-tui-gui'), {
    view: 'docs',
    slug: 'contoh-game-tui-gui',
  });
  assert.deepEqual(parsePortalRoute('/playground'), { view: 'playground' });
  assert.deepEqual(parsePortalRoute('/p/abc123xyz'), {
    view: 'playground',
    shareId: 'abc123xyz',
  });
  assert.deepEqual(parsePortalRoute('/studio'), { view: 'studio' });
});

test('wrangler.jsonc and open-next.config.ts configure R2 Regional Cache, UNUL_KV, and aligned self-reference', () => {
  const wranglerRaw = readFileSync(resolve(process.cwd(), 'wrangler.jsonc'), 'utf8');
  const wrangler = JSON.parse(wranglerRaw) as {
    name: string;
    services?: Array<{ binding: string; service: string }>;
    kv_namespaces?: Array<{ binding: string }>;
    r2_buckets?: Array<{ binding: string; bucket_name: string }>;
  };

  assert.equal(wrangler.name, 'wisatamasalalu');
  assert.deepEqual(wrangler.services, [
    { binding: 'WORKER_SELF_REFERENCE', service: 'wisatamasalalu' },
  ]);
  assert.ok(
    wrangler.kv_namespaces?.some((kv) => kv.binding === 'UNUL_KV'),
    'UNUL_KV binding must be defined in wrangler.jsonc'
  );
  assert.ok(
    wrangler.r2_buckets?.some(
      (r2) =>
        r2.binding === 'NEXT_INC_CACHE_R2_BUCKET' &&
        r2.bucket_name === 'ai-studio-applet-opennext-cache'
    ),
    'NEXT_INC_CACHE_R2_BUCKET -> ai-studio-applet-opennext-cache binding must be defined in wrangler.jsonc'
  );

  const openNextRaw = readFileSync(resolve(process.cwd(), 'open-next.config.ts'), 'utf8');
  assert.match(openNextRaw, /r2-incremental-cache/);
  assert.match(openNextRaw, /regional-cache/);
  assert.match(openNextRaw, /withRegionalCache\s*\(\s*r2IncrementalCache/);
  assert.match(openNextRaw, /mode:\s*['"]long-lived['"]/);
  assert.match(openNextRaw, /shouldLazilyUpdateOnCacheHit:\s*true/);
});

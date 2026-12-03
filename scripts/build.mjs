import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

function run(cmd, args, extraEnv = {}) {
  const result = spawnSync(cmd, args, {
    stdio: 'inherit',
    shell: process.platform === 'win32',
    env: { ...process.env, ...extraEnv },
  });
  if (result.error) {
    console.error(`[build] Failed to start ${cmd}:`, result.error.message);
    process.exit(1);
  }
  if (typeof result.status === 'number' && result.status !== 0) {
    process.exit(result.status);
  }
}

function hasBinary(binName) {
  const probe = spawnSync(process.platform === 'win32' ? 'where' : 'which', [binName], {
    stdio: 'ignore',
  });
  return probe.status === 0;
}

const isCloudflareWorkersCi =
  (process.env.WORKERS_CI === '1' || process.env.WORKERS_CI === 'true') &&
  process.env.UNUL_IN_OPENNEXT_BUILD !== '1';

if (isCloudflareWorkersCi) {
  console.log('[build] Cloudflare Workers Builds detected (WORKERS_CI=1).');
  const openNextPkgPath = resolve(process.cwd(), 'node_modules/@opennextjs/cloudflare/package.json');

  if (!existsSync(openNextPkgPath)) {
    console.log('[build] Installing @opennextjs/cloudflare and wrangler for Worker bundle...');
    if (hasBinary('bun')) {
      run('bun', ['add', '-d', '@opennextjs/cloudflare@^1.20.18', 'wrangler@^4.167.0']);
    } else {
      run('npm', ['install', '--no-save', '@opennextjs/cloudflare@^1.20.18', 'wrangler@^4.167.0']);
    }
  }

  console.log('[build] Building OpenNext bundle (.open-next/worker.js & .open-next/assets)...');
  const openNextBin = resolve(process.cwd(), 'node_modules/.bin/opennextjs-cloudflare');
  if (existsSync(openNextBin)) {
    run(openNextBin, ['build'], {
      NODE_ENV: 'production',
      UNUL_IN_OPENNEXT_BUILD: '1',
      DEPLOY_TARGET: process.env.DEPLOY_TARGET || 'cloudflare',
    });
  } else {
    run('npx', ['--yes', '@opennextjs/cloudflare', 'build'], {
      NODE_ENV: 'production',
      UNUL_IN_OPENNEXT_BUILD: '1',
      DEPLOY_TARGET: process.env.DEPLOY_TARGET || 'cloudflare',
    });
  }
} else {
  const nextBin = resolve(process.cwd(), 'node_modules/.bin/next');
  if (existsSync(nextBin)) {
    run(nextBin, ['build'], { NODE_ENV: 'production' });
  } else {
    run('npx', ['next', 'build'], { NODE_ENV: 'production' });
  }
}

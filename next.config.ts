import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';
import { resolveDeployConfig } from './lib/deploy-config';

const deployConfig = resolveDeployConfig(process.env);

export default function createNextConfig(phase: string): NextConfig {
  const isDevServer = phase === PHASE_DEVELOPMENT_SERVER;

  const baseConfig: NextConfig = {
    reactStrictMode: true,
    distDir: isDevServer ? '.next-dev' : '.next',
    eslint: {
      ignoreDuringBuilds: true,
    },
    typescript: {
      ignoreBuildErrors: true,
    },
    images: {
      unoptimized: true,
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'picsum.photos',
          port: '',
          pathname: '/**',
        },
      ],
    },
    output: deployConfig.isStaticExport ? 'export' : 'standalone',
    basePath: deployConfig.basePath || undefined,
    trailingSlash: deployConfig.trailingSlash,
    env: {
      NEXT_PUBLIC_DEPLOY_MODE: deployConfig.target,
    },
    transpilePackages: ['motion'],
    // Exclude dev-only, build-only, and unused binary packages from standalone NFT tracing
    // to keep production builds fast (<20s) and avoid control-plane/CI build timeouts.
    outputFileTracingExcludes: {
      '*': [
        '**/node_modules/typescript/**',
        '**/node_modules/@swc/**',
        '**/node_modules/sharp/**',
        '**/node_modules/@img/**',
        '**/node_modules/caniuse-lite/**',
        '**/node_modules/firebase-tools/**',
        '**/node_modules/eslint*/**',
        '**/node_modules/tailwindcss/**',
        '**/next/dist/compiled/babel/**',
        '**/next/dist/compiled/webpack/**',
        '**/next/dist/compiled/webpack-sources*/**',
        '**/next/dist/compiled/terser/**',
        '**/next/dist/compiled/cssnano*/**',
        '**/next/dist/compiled/postcss*/**',
        '**/next/dist/compiled/react-refresh/**',
        '**/next/dist/build/webpack/**',
        '**/next/dist/build/webpack-build/**',
        '**/next/dist/build/webpack-config*',
        '**/next/dist/build/babel/**',
        '**/next/dist/build/swc/**',
        '**/next/dist/build/turbopack*/**',
        '**/next/dist/server/typescript/**',
        '**/next/dist/server/dev/next-dev-server*',
        '**/next/dist/server/dev/hot-reloader-webpack*',
        '**/next/dist/server/dev/hot-reloader-turbopack*',
        '**/next/dist/server/dev/turbopack*/**',
        '**/next/dist/client/dev/**',
        '**/next/dist/experimental/testmode/**',
        '**/.next-dev/**',
        '**/.antigravity/**',
        '**/.vscode/**',
        '**/public/assets/aistudio/**',
      ],
    },
    experimental: isDevServer
      ? undefined
      : {
          webpackBuildWorker: true,
          parallelServerCompiles: true,
          parallelServerBuildTraces: true,
        },
  };

  if (isDevServer && process.env.DISABLE_HMR === 'true') {
    baseConfig.webpack = (config) => {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      config.watchOptions = {
        ignored: /.*/,
      };
      return config;
    };
  }

  return baseConfig;
}

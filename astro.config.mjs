import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import node from '@astrojs/node';
import cloudflare from '@astrojs/cloudflare';
import { fileURLToPath } from 'node:url';

const isCloudflare = process.env.DEPLOY_TARGET === 'cloudflare' || Boolean(process.env.CF_PAGES);

// https://astro.build/config
export default defineConfig({
  site: 'https://weather.topnepali.com',
  output: 'server',
  session: false,
  security: {
    checkOrigin: false,
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  compressHTML: true,
  build: {
    format: 'file',
    inlineStylesheets: 'always',
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ne'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  adapter: isCloudflare ? cloudflare({ imageService: 'passthrough', prerenderEnvironment: 'node' }) : node({ mode: 'standalone' }),
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: [
        { find: '@', replacement: fileURLToPath(new URL('./src', import.meta.url)) },
        ...(!isCloudflare ? [
          { find: 'cloudflare:workers', replacement: fileURLToPath(new URL('./src/lib/cloudflare-workers-shim.ts', import.meta.url)) },
        ] : []),
      ],
    },
    build: {
      cssMinify: true,
      minify: 'esbuild',
    },
    server: {
      watch: {
        usePolling: true,
      },
    },
  },
});

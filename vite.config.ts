import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { sitePaths } from './src/data/routes';

export default defineConfig(({ command }) => {
  const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url = process.env.OFFLINE_SITE_URL || (vercelDomain ? 'https://' + vercelDomain : '');
  const origin = command === 'build' && url ? new URL(url).origin : undefined;
  return {
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react';
            if (/node_modules\/(gsap|lenis)\//.test(id)) return 'scroll-motion';
          },
        },
      },
    },
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'offline-seo',
        apply: 'build',
        transformIndexHtml(html) {
          if (!origin) return html;
          return html.replace('content="/images/hero.webp"', 'content="' + new URL('/images/hero.webp', origin).href + '"');
        },
        generateBundle() {
          if (!origin) return;
          const entries = sitePaths.map((path) => '<url><loc>' + new URL(path, origin).href + '</loc></url>');
          this.emitFile({
            type: 'asset', fileName: 'sitemap.xml',
            source: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries.join('\n') + '\n</urlset>\n',
          });
          this.emitFile({
            type: 'asset', fileName: 'robots.txt',
            source: 'User-agent: *\nAllow: /\nSitemap: ' + new URL('/sitemap.xml', origin).href + '\n',
          });
        },
      },
    ],
  };
});

import { defineConfig } from 'vite';
export default defineConfig({
  base: './',
  server: {
    host: '0.0.0.0',
    allowedHosts: ['.e2b.app'],
    hmr: false,
    fs: {
      strict: true,
      allow: [process.cwd()],
      deny: [
        '.env',
        '.env.*',
        '*.{crt,pem}',
        '**/.git/**',
        '**/reference-originals/**',
        '**/.cache/**',
      ],
    },
  },
  preview: { host: '0.0.0.0', allowedHosts: ['.e2b.app'] },
  build: {
    assetsInlineLimit: 200000,
    chunkSizeWarningLimit: 1150,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
});

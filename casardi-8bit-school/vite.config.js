import { defineConfig, loadEnv } from 'vite';
const overrides = loadEnv(
  process.env.NODE_ENV === 'development' ? 'development' : 'production',
  process.cwd(),
  'VITE_',
);
const online = process.env.BUILD_EDITION === 'web';
process.env.VITE_CANONICAL ||=
  overrides.VITE_CANONICAL ||
  'https://raw.githack.com/dreamer2664/openday/casardi-8bit-school-explorer/casardi-8bit-school/CASARDI-8-BIT-SCHOOL.html';
process.env.VITE_SOCIAL_IMAGE ||=
  overrides.VITE_SOCIAL_IMAGE ||
  'https://raw.githubusercontent.com/dreamer2664/openday/casardi-8bit-school-explorer/casardi-8bit-school/docs/revisione/cartolina-og.png';
const csp = `default-src 'none'; script-src ${online ? "'self' " : ''}'unsafe-inline'; style-src ${online ? "'self' " : ''}'unsafe-inline'; img-src ${online ? "'self' " : ''}data: blob:; font-src ${online ? "'self' " : ''}data:; connect-src ${online ? "'self' data: blob:" : 'data: blob:'}; object-src 'none'; base-uri 'none'; form-action 'none'`;
export default defineConfig({
  plugins: [
    {
      name: 'production-policy',
      apply: 'build',
      transformIndexHtml: {
        order: 'post',
        handler: (html) =>
          html.replace(
            '<meta charset="utf-8"',
            `<meta http-equiv="Content-Security-Policy" content="${csp}"/><meta charset="utf-8"`,
          ),
      },
    },
  ],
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
    outDir: online ? 'web' : 'dist',
    modulePreload: false,
    cssCodeSplit: online,
    assetsInlineLimit: online ? 0 : 200000,
    chunkSizeWarningLimit: 1150,
    rollupOptions: { output: { inlineDynamicImports: !online } },
  },
});

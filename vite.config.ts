import path from 'node:path';
import { fileURLToPath } from 'node:url';

import inertia from '@inertiajs/vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
import { defineConfig, lazyPlugins } from 'vite-plus';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  lint: {
    ignorePatterns: [
      'public/**',
      'bootstrap/ssr/**',
      'storage/**',
      'resources/js/components/fabricui/**',
      'resources/js/lib/fabricui/**',
    ],
    options: { denyWarnings: true, typeAware: true, typeCheck: true },
  },
  fmt: {
    printWidth: 120,
    tabWidth: 4,
    singleQuote: true,
    ignorePatterns: [
      '**/*.md',
      'resources/views/**',
      'docs/cloudflare-login-ui/**',
      'resources/js/components/fabricui/**',
      'resources/js/lib/fabricui/**',
      'resources/css/fabric-theme.css',
    ],
  },
  plugins: lazyPlugins(() => [
    laravel({
      input: ['resources/css/app.css', 'resources/js/app.tsx'],
      refresh: false,
      detectTls: false,
    }),
    inertia(),
    react(),
    tailwindcss(),
  ]),
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './resources/js'),
    },
  },
  server: {
    host: 'localhost',
    watch: { ignored: ['**/storage/**'] },
  },
});

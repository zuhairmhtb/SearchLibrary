import { defineConfig } from 'vite';
import { resolve } from 'path';
import dts from 'vite-plugin-dts';

export default defineConfig({
  plugins: [
    dts({
      include: ['src/**/*'],
      exclude: ['src/**/*.test.ts', 'src/**/*.spec.ts'],
    }),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'InstantSearch',
      formats: ['es', 'cjs'],
      fileName: (format) => `index.${format === 'es' ? 'js' : 'cjs'}`,
    },
    rollupOptions: {
      external: [
        '@elastic/elasticsearch',
        '@searchkit/instantsearch-client',
        'searchkit',
        'ipaddr.js',
        'lodash',
      ],
      output: {
        preserveModules: false,
        globals: {
          '@elastic/elasticsearch': 'Elasticsearch',
          '@searchkit/instantsearch-client': 'SearchkitInstantSearchClient',
          'searchkit': 'Searchkit',
          'ipaddr.js': 'ipaddr',
          'lodash': 'lodash',
        },
      },
    },
    sourcemap: true,
    emptyOutDir: true,
    minify: true,
    outDir: 'build',
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
});

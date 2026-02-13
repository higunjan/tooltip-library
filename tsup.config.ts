import { defineConfig } from 'tsup';

export default defineConfig([
  {
    entry: { index: 'src/index.ts' },
    format: ['esm', 'cjs'],
    dts: true,
    clean: true,
    sourcemap: true,
  },
  {
    entry: { react: 'src/react.tsx' },
    format: ['esm', 'cjs'],
    dts: true,
    external: ['react', 'react-dom'],
    sourcemap: true,
  },
  {
    entry: { angular: 'src/angular.ts' },
    format: ['esm', 'cjs'],
    dts: true,
    sourcemap: true,
  },
]);

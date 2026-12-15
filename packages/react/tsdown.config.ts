import { defineConfig, type UserConfig } from 'tsdown';

const config: UserConfig = {
  entry: ['src/index.ts'],
  platform: 'neutral',
  format: ['esm', 'cjs'],
  outDir: 'dist',
  dts: true,
  sourcemap: true,
  minify: true,
  clean: true,
};

export default defineConfig(config);

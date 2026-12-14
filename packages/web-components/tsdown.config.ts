import { defineConfig, type UserConfig } from 'tsdown';

const config: UserConfig = {
  entry: ['src/index.ts'],
  platform: 'neutral',
  format: ['esm'],
  outDir: '../../dist/moxie-web-components',
  dts: true,
  sourcemap: true,
  minify: true,
  clean: true,
  deps: {
    neverBundle: [
      'lit',
      'lit/decorators.js',
      'lit/directive.js',
      'lit/directives/class-map.js',
      'lit/directives/if-defined.js',
      'lit/directives/style-map.js',
      '@lit/reactive-element',
      '@lit/reactive-element/decorators.js',
    ],
  },
};

export default defineConfig(config);
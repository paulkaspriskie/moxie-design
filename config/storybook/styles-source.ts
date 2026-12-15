/**
 *  @fileOverview Vite plugin that serves @moxie-design/styles from its source
 *  CSS instead of its built dist/, so Storybook picks up style edits live
 *  without running the styles build first.
 *
 *  @moxie-design/styles                      → src/css/index.css
 *  @moxie-design/styles/<file>.css           → src/css/<file>.css
 *  @moxie-design/styles/components/<x>.css.js → src/css/components/<x>.css?inline
 *
 *  `?inline` makes Vite return the compiled CSS as a default-exported string:
 *  the same shape as the built .css.js modules the web components import.
 *
 *  Only Storybook uses this. Library builds (tsdown) still import the built
 *  dist/ files, exactly as consumers do.
 */
import path from 'node:path';
import type { Plugin } from 'vite';

const stylesDir = path.resolve(import.meta.dirname, '../../packages/styles');
const srcDir = path.join(stylesDir, 'src/css');

export default function stylesSource(): Plugin {
  return {
    name: 'moxie-styles-source',
    config: () => ({
      resolve: {
        alias: [
          {
            find: /^@moxie-design\/styles\/components\/(.+)\.css\.js$/,
            replacement: `${srcDir}/components/$1.css?inline`,
          },
          {
            find: /^@moxie-design\/styles\/(.+\.css)$/,
            replacement: `${srcDir}/$1`,
          },
          {
            find: /^@moxie-design\/styles$/,
            replacement: `${srcDir}/index.css`,
          },
        ],
      },
      // Use the styles package's PostCSS config (nesting, imports, prefixes).
      css: {
        postcss: stylesDir,
      },
    }),
  };
}

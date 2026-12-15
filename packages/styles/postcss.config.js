/**
 * Shared PostCSS plugins, used by bin/build-css.js and picked up automatically
 * by Storybook (Vite), so CSS behaves the same in both.
 *
 * postcss-nested runs before autoprefixer so nested rules are flattened first.
 * It also gives Sass-style `&` concatenation (`&--secondary` → `.mds-button--secondary`),
 * which native CSS nesting does not support.
 */
import autoprefixer from 'autoprefixer';
import postcssImport from 'postcss-import';
import postcssNested from 'postcss-nested';

export default {
  plugins: [postcssImport(), postcssNested(), autoprefixer()],
};

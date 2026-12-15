const { defineConfig, globalIgnores } = require('eslint/config');
const js = require('@eslint/js');
const tseslint = require('typescript-eslint');
const globals = require('globals');
const prettier = require('eslint-config-prettier');
const pluginPrettier = require('eslint-plugin-prettier');
const prettierConfig = require('../prettier/prettier.config.js');

module.exports = defineConfig([
  globalIgnores(['**/node_modules/', '**/dist/', '**/storybook-static/']),

  js.configs.recommended,
  tseslint.configs.recommended,
  prettier,

  {
    files: ['**/*.{js,cjs,mjs,ts,tsx}'],
    plugins: {
      prettier: pluginPrettier,
    },
    rules: {
      // Pass the shared config explicitly: it lives in config/prettier/, where
      // Prettier's own config lookup would not find it.
      'prettier/prettier': ['error', prettierConfig],
      'padding-line-between-statements': [
        'error',
        // { blankLine: "always", prev: ["const", "let", "var"], next: "*" },
        // { blankLine: "always", prev: "*", next: "function" },
        // { blankLine: "always", prev: "*", next: "class" },
      ],
    },
  },

  // Component source runs in the browser.
  {
    files: ['packages/*/src/**/*.{js,ts,tsx}'],
    languageOptions: {
      globals: globals.browser,
    },
  },

  // Build scripts, tooling config and shared utilities run in Node.
  {
    files: [
      'config/**/*.js',
      'utilities/**/*.js',
      'packages/*/bin/**/*.js',
      'packages/*/.storybook/**/*.ts',
      'packages/*/tsdown.config.ts',
    ],
    languageOptions: {
      globals: globals.node,
    },
  },

  // These files are CommonJS (no "type": "module" in their package.json).
  {
    files: [
      'config/**/*.js',
      'utilities/**/*.js',
      'packages/styles/bin/**/*.js',
    ],
    languageOptions: {
      sourceType: 'commonjs',
    },
    rules: {
      '@typescript-eslint/no-require-imports': 'off',
    },
  },
]);

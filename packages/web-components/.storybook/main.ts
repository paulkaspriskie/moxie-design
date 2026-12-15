import type { StorybookConfig } from '@storybook/web-components-vite';
import { mergeConfig } from 'vite';
import stylesSource from '../../../config/storybook/styles-source';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: ['@storybook/addon-docs'],
  framework: {
    name: '@storybook/web-components-vite',
    options: {},
  },
  core: {
    disableTelemetry: true,
  },
  // Serve @moxie-design/styles from source so style edits show up live.
  viteFinal: (viteConfig) =>
    mergeConfig(viteConfig, { plugins: [stylesSource()] }),
};

export default config;

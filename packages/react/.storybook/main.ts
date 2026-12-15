import type { StorybookConfig } from '@storybook/react-vite';
import { mergeConfig } from 'vite';
import stylesSource from '../../../config/storybook/styles-source';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: ['@storybook/addon-docs'],
  framework: {
    name: '@storybook/react-vite',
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

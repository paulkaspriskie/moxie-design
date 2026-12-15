import type { Preview } from '@storybook/html-vite';

// Vite compiles this with ../postcss.config.js, so nesting works here too.
import '../src/css/index.css';

const preview: Preview = {};

export default preview;

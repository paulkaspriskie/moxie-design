import type { Preview } from '@storybook/web-components-vite';

// Web components carry their own component CSS in their shadow roots; the
// page only needs the design tokens, which reach inside as custom properties.
import '@moxie-design/styles/tokens.css';
import '@moxie-design/styles/base.css';

const preview: Preview = {};

export default preview;

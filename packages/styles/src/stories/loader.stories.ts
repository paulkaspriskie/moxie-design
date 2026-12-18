import type { Meta, StoryObj } from '@storybook/html-vite';

interface LoaderArgs {
  size: number;
  centered: boolean;
}

const meta: Meta<LoaderArgs> = {
  title: 'Components/Loader',
  args: {
    size: 24,
    centered: false,
  },
  render: ({ size, centered }) => `
    <span class="mds-loader${centered ? ' mds-loader--centered' : ''}" role="status" aria-label="Loading">
      <svg class="mds-loader__icon" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle class="mds-loader__dot" cx="4" cy="12" r="3"></circle>
        <circle class="mds-loader__dot" cx="12" cy="12" r="3"></circle>
        <circle class="mds-loader__dot" cx="20" cy="12" r="3"></circle>
      </svg>
    </span>`,
};

export default meta;

type Story = StoryObj<LoaderArgs>;

export const Default: Story = {};

export const Centered: Story = {
  args: { centered: true },
};

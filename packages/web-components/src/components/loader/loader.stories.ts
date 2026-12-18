import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './loader';

interface LoaderArgs {
  size: number;
  label: string;
  centered: boolean;
}

const meta: Meta<LoaderArgs> = {
  title: 'Components/Loader',
  component: 'mds-loader',
  args: {
    size: 24,
    label: 'Loading',
    centered: false,
  },
  render: ({ size, label, centered }) => html`
    <mds-loader size=${size} label=${label} ?centered=${centered}></mds-loader>
  `,
};

export default meta;

type Story = StoryObj<LoaderArgs>;

export const Default: Story = {};

export const Large: Story = {
  args: { size: 48 },
};

export const Centered: Story = {
  args: { centered: true },
};

export const InheritsColor: Story = {
  render: ({ label }) => html`
    <p style="color: #da1e28">
      Saving <mds-loader size="16" label=${label}></mds-loader>
    </p>
  `,
};

import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './percent-bar';
import type { PercentBarSegment } from './percent-bar';

interface PercentBarArgs {
  segments: PercentBarSegment[];
  height: number;
  showLabels: boolean;
}

const meta: Meta<PercentBarArgs> = {
  title: 'Components/PercentBar',
  component: 'mds-percent-bar',
  args: {
    segments: [
      { label: 'Complete', value: 60, color: '#24a148' },
      { label: 'In progress', value: 25, color: '#f1c21b' },
      { label: 'Blocked', value: 15, color: '#da1e28' },
    ],
    height: 10,
    showLabels: false,
  },
  render: ({ segments, height, showLabels }) => html`
    <mds-percent-bar
      .segments=${segments}
      height=${height}
      ?show-labels=${showLabels}
    ></mds-percent-bar>
  `,
};

export default meta;

type Story = StoryObj<PercentBarArgs>;

export const Default: Story = {};

export const WithLabels: Story = {
  args: { showLabels: true },
};

export const Tall: Story = {
  args: { height: 24, showLabels: true },
};

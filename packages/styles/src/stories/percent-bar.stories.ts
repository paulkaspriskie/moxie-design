import type { Meta, StoryObj } from '@storybook/html-vite';

interface Segment {
  label: string;
  value: number;
  color: string;
}

interface PercentBarArgs {
  segments: Segment[];
  height: number;
  showLabels: boolean;
}

const meta: Meta<PercentBarArgs> = {
  title: 'Components/PercentBar',
  args: {
    segments: [
      { label: 'Complete', value: 60, color: '#24a148' },
      { label: 'In progress', value: 25, color: '#f1c21b' },
      { label: 'Blocked', value: 15, color: '#da1e28' },
    ],
    height: 10,
    showLabels: false,
  },
  render: ({ segments, height, showLabels }) => {
    const total = segments.reduce((sum, { value }) => sum + value, 0);
    const bar = (segment: Segment) =>
      `<div class="mds-percent-bar__segment" style="width: ${(segment.value / total) * 100}%; background-color: ${segment.color}"></div>`;
    const legendItem = (segment: Segment) => `
      <div class="mds-percent-bar__legend-item">
        <span class="mds-percent-bar__legend-color" style="background-color: ${segment.color}"></span>
        <span>${segment.label}</span>
      </div>`;

    return `
      <div class="mds-percent-bar">
        <div class="mds-percent-bar__track" style="height: ${height}px">
          ${segments.map(bar).join('')}
        </div>
        ${showLabels ? `<div class="mds-percent-bar__legend">${segments.map(legendItem).join('')}</div>` : ''}
      </div>`;
  },
};

export default meta;

type Story = StoryObj<PercentBarArgs>;

export const Default: Story = {};

export const WithLabels: Story = {
  args: { showLabels: true },
};

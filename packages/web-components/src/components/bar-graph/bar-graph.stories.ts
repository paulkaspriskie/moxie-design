import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './bar-graph';
import type { BarGraphDataset, BarGraphOrientation } from './bar-graph';

interface BarGraphArgs {
  labels: string[];
  datasets: BarGraphDataset[];
  height: number;
  orientation: BarGraphOrientation;
}

const meta: Meta<BarGraphArgs> = {
  title: 'Components/BarGraph',
  component: 'mds-bar-graph',
  args: {
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    datasets: [
      { label: 'Revenue', color: '#0f62fe', values: [120, 150, 90, 180] },
      { label: 'Costs', color: '#8a3ffc', values: [80, 95, 110, 100] },
    ],
    height: 300,
    orientation: 'vertical',
  },
  argTypes: {
    orientation: {
      control: 'inline-radio',
      options: ['vertical', 'horizontal'],
    },
  },
  render: ({ labels, datasets, height, orientation }) => html`
    <mds-bar-graph
      .labels=${labels}
      .datasets=${datasets}
      height=${height}
      orientation=${orientation}
    ></mds-bar-graph>
  `,
};

export default meta;

type Story = StoryObj<BarGraphArgs>;

export const Vertical: Story = {};

export const Horizontal: Story = {
  args: { orientation: 'horizontal' },
};

export const NegativeValues: Story = {
  args: {
    datasets: [
      { label: 'Profit', color: '#24a148', values: [40, -25, 60, -10] },
    ],
  },
};

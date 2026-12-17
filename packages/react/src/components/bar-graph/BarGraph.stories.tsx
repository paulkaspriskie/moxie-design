import type { Meta, StoryObj } from '@storybook/react-vite';
import { BarGraph } from './BarGraph';

const meta = {
  title: 'Components/BarGraph',
  component: BarGraph,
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
} satisfies Meta<typeof BarGraph>;

export default meta;

type Story = StoryObj<typeof meta>;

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

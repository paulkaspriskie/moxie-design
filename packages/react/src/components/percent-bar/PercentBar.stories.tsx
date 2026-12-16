import type { Meta, StoryObj } from '@storybook/react-vite';
import { PercentBar } from './PercentBar';

const meta = {
  title: 'Components/PercentBar',
  component: PercentBar,
  args: {
    segments: [
      { label: 'Complete', value: 60, color: '#24a148' },
      { label: 'In progress', value: 25, color: '#f1c21b' },
      { label: 'Blocked', value: 15, color: '#da1e28' },
    ],
    height: 10,
    showLabels: false,
  },
} satisfies Meta<typeof PercentBar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithLabels: Story = {
  args: { showLabels: true },
};

export const Tall: Story = {
  args: { height: 24, showLabels: true },
};

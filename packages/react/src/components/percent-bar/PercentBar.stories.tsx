import type { Meta, StoryObj } from '@storybook/react-vite';
import { PercentBar, PercentBarSegment } from './PercentBar';

const segments = [
  <PercentBarSegment
    key="complete"
    label="Complete"
    value={60}
    color="#24a148"
  />,
  <PercentBarSegment
    key="progress"
    label="In progress"
    value={25}
    color="#f1c21b"
  />,
  <PercentBarSegment
    key="blocked"
    label="Blocked"
    value={15}
    color="#da1e28"
  />,
];

const meta = {
  title: 'Components/PercentBar',
  component: PercentBar,
  subcomponents: { PercentBarSegment },
  args: {
    height: 10,
    showLabels: false,
    children: segments,
  },
  argTypes: {
    children: { control: false },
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

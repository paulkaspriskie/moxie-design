import type { Meta, StoryObj } from '@storybook/react-vite';
import { Loader } from './Loader';

const meta = {
  title: 'Components/Loader',
  component: Loader,
  args: {
    size: 24,
    label: 'Loading',
    centered: false,
  },
} satisfies Meta<typeof Loader>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Large: Story = {
  args: { size: 48 },
};

export const Centered: Story = {
  args: { centered: true },
};

export const InheritsColor: Story = {
  render: (args) => (
    <p style={{ color: '#da1e28' }}>
      Saving <Loader {...args} size={16} />
    </p>
  ),
};

import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Segment, SegmentedControl } from './SegmentedControl';

const meta = {
  title: 'Components/SegmentedControl',
  component: SegmentedControl,
  subcomponents: { Segment },
  args: {
    label: 'Time range',
    defaultValue: 'week',
    disabled: false,
    children: [
      <Segment key="day" value="day">
        Day
      </Segment>,
      <Segment key="week" value="week">
        Week
      </Segment>,
      <Segment key="month" value="month">
        Month
      </Segment>,
    ],
  },
  argTypes: {
    children: { control: false },
  },
} satisfies Meta<typeof SegmentedControl>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithDisabledSegment: Story = {
  args: {
    children: [
      <Segment key="day" value="day">
        Day
      </Segment>,
      <Segment key="week" value="week">
        Week
      </Segment>,
      <Segment key="month" value="month" disabled>
        Month
      </Segment>,
    ],
  },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const Controlled: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('month');

    return (
      <div>
        <SegmentedControl
          {...args}
          defaultValue={undefined}
          value={value}
          onChange={setValue}
        />
        <p>Selected: {value}</p>
      </div>
    );
  },
};

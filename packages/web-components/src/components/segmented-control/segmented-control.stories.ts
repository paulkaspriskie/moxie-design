import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './segmented-control';

interface SegmentedControlArgs {
  label: string;
  value: string;
  disabled: boolean;
}

const meta: Meta<SegmentedControlArgs> = {
  title: 'Components/SegmentedControl',
  component: 'mds-segmented-control',
  subcomponents: { Segment: 'mds-segment' },
  args: {
    label: 'Time range',
    value: 'week',
    disabled: false,
  },
  render: ({ label, value, disabled }) => html`
    <mds-segmented-control label=${label} value=${value} ?disabled=${disabled}>
      <mds-segment value="day">Day</mds-segment>
      <mds-segment value="week">Week</mds-segment>
      <mds-segment value="month">Month</mds-segment>
    </mds-segmented-control>
  `,
};

export default meta;

type Story = StoryObj<SegmentedControlArgs>;

export const Default: Story = {};

export const WithDisabledSegment: Story = {
  render: ({ label, value }) => html`
    <mds-segmented-control label=${label} value=${value}>
      <mds-segment value="day">Day</mds-segment>
      <mds-segment value="week">Week</mds-segment>
      <mds-segment value="month" disabled>Month</mds-segment>
    </mds-segmented-control>
  `,
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const ChangeEvent: Story = {
  render: ({ label, value }) => html`
    <mds-segmented-control
      label=${label}
      value=${value}
      @change=${(event: CustomEvent<{ value: string }>) => {
        const output = (event.target as HTMLElement).nextElementSibling;

        if (output) output.textContent = `Selected: ${event.detail.value}`;
      }}
    >
      <mds-segment value="day">Day</mds-segment>
      <mds-segment value="week">Week</mds-segment>
      <mds-segment value="month">Month</mds-segment>
    </mds-segmented-control>
    <p>Selected: ${value}</p>
  `,
};

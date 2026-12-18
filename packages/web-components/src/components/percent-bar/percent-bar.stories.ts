import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './percent-bar';

interface PercentBarArgs {
  height: number;
  showLabels: boolean;
}

const meta: Meta<PercentBarArgs> = {
  title: 'Components/PercentBar',
  component: 'mds-percent-bar',
  subcomponents: { PercentBarSegment: 'mds-percent-bar-segment' },
  args: {
    height: 10,
    showLabels: false,
  },
  render: ({ height, showLabels }) => html`
    <mds-percent-bar height=${height} ?show-labels=${showLabels}>
      <mds-percent-bar-segment
        label="Complete"
        value="60"
        color="#24a148"
      ></mds-percent-bar-segment>
      <mds-percent-bar-segment
        label="In progress"
        value="25"
        color="#f1c21b"
      ></mds-percent-bar-segment>
      <mds-percent-bar-segment
        label="Blocked"
        value="15"
        color="#da1e28"
      ></mds-percent-bar-segment>
    </mds-percent-bar>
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

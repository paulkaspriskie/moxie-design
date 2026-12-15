import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './button';

interface ButtonArgs {
  label: string;
  variant: 'primary' | 'secondary';
  disabled: boolean;
}

const meta: Meta<ButtonArgs> = {
  title: 'Components/Button',
  component: 'mds-button',
  args: {
    label: 'Button',
    variant: 'primary',
    disabled: false,
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary'] },
  },
  render: ({ label, variant, disabled }) => html`
    <mds-button variant=${variant} ?disabled=${disabled}>${label}</mds-button>
  `,
};

export default meta;

type Story = StoryObj<ButtonArgs>;

export const Primary: Story = {};

export const Secondary: Story = {
  args: { variant: 'secondary' },
};

export const Disabled: Story = {
  args: { disabled: true },
};

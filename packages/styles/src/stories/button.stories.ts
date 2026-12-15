import type { Meta, StoryObj } from '@storybook/html-vite';

interface ButtonArgs {
  label: string;
  variant: 'primary' | 'secondary';
  disabled: boolean;
}

const meta: Meta<ButtonArgs> = {
  title: 'Components/Button',
  args: {
    label: 'Button',
    variant: 'primary',
    disabled: false,
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary'] },
  },
  render: ({ label, variant, disabled }) => {
    const button = document.createElement('button');

    button.type = 'button';
    button.className = [
      'mds-button',
      variant === 'secondary' && 'mds-button--secondary',
    ]
      .filter(Boolean)
      .join(' ');
    button.disabled = disabled;
    button.textContent = label;

    return button;
  },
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

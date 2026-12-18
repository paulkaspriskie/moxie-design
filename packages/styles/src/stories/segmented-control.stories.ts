import type { Meta, StoryObj } from '@storybook/html-vite';

interface SegmentedControlArgs {
  options: string[];
  selected: string;
}

const meta: Meta<SegmentedControlArgs> = {
  title: 'Components/SegmentedControl',
  args: {
    options: ['Day', 'Week', 'Month'],
    selected: 'Week',
  },
  render: ({ options, selected }) => `
    <div class="mds-segmented-control" role="radiogroup" aria-label="Time range">
      ${options
        .map(
          (option) => `
            <label class="mds-segmented-control__option">
              <input class="mds-segmented-control__input" type="radio" name="range" value="${option}" ${option === selected ? 'checked' : ''} />
              <span class="mds-segmented-control__label">${option}</span>
            </label>`
        )
        .join('')}
    </div>`,
};

export default meta;

type Story = StoryObj<SegmentedControlArgs>;

export const Default: Story = {};

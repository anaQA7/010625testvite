import type { Meta, StoryObj } from '@storybook/react';
import DeepDive from '@/components/DeepDive';

const meta = {
  title: 'Components/DeepDive',
  component: DeepDive,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: { type: 'text' },
      description: 'The title displayed at the top of the component',
    },
    description: {
      control: { type: 'text' },
      description: 'The description text displayed below the title',
    },
    variant: {
      control: { type: 'radio' },
      options: ['default', 'featured', 'minimal'],
      description: 'Visual style variant of the component',
    },
    children: {
      control: { type: 'text' },
      description: 'Content displayed in the body of the component',
    },
  },
} satisfies Meta<typeof DeepDive>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Discover Hidden Gems',
    description: 'Explore unique destinations and experiences that most travelers never find. Our curated selection brings you closer to authentic local culture.',
    children: 'This is additional content that can include any React elements or text.',
    variant: 'default',
  },
};

export const Featured: Story = {
  args: {
    title: 'Featured Experience',
    description: 'This special offering has been handpicked by our team for its exceptional quality and unique appeal.',
    children: 'Featured content gets special treatment with enhanced visual prominence.',
    variant: 'featured',
  },
};

export const Minimal: Story = {
  args: {
    title: 'Quick Tip',
    description: 'A brief piece of information that doesn\'t need heavy visual emphasis.',
    children: 'Minimal styling for secondary or supporting content.',
    variant: 'minimal',
  },
};

export const TitleOnly: Story = {
  args: {
    title: 'Simple Header',
    variant: 'default',
  },
  argTypes: {
    description: { table: { disable: true } },
    children: { table: { disable: true } },
  },
};

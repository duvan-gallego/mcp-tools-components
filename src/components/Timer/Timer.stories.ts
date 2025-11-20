import type { Meta, StoryObj } from '@storybook/react-vite';

import Timer from './Timer';


const meta = {
  title: 'Tools/Timer',
  component: Timer,
  parameters: {
    layout: 'centered',
  },

  tags: ['autodocs'],
} satisfies Meta<typeof Timer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {},
};
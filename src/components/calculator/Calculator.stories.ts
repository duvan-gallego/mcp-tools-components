import type { Meta, StoryObj } from '@storybook/react-vite';

import Calculator from './Calculator';


const meta = {
  title: 'Tools/Calculator',
  component: Calculator,
  parameters: {
    layout: 'centered',
  },

  tags: ['autodocs'],
} satisfies Meta<typeof Calculator>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {},
};
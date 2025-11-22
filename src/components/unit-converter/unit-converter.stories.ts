import type { Meta, StoryObj } from '@storybook/react-vite';

import UnitConverter from './unit-converter';


const meta = {
  title: 'Tools/UnitConverter',
  component: UnitConverter,
  parameters: {
    layout: 'centered',
  },

  tags: ['autodocs'],
} satisfies Meta<typeof UnitConverter>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {},
};
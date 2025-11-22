import type { Meta, StoryObj } from '@storybook/react-vite';

import JsonFormatter from './json-formatter';


const meta = {
  title: 'Tools/JsonFormatter',
  component: JsonFormatter,
  parameters: {
    layout: 'centered',
  },

  tags: ['autodocs'],
} satisfies Meta<typeof JsonFormatter>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {},
};
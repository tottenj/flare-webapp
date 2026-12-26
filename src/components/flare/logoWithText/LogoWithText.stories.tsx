import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import LogoWithText from './LogoWithText';

const meta = {
  title: 'Brand Assets/Logo With Text',
  component: LogoWithText,
  args: { size: 'small' },
} satisfies Meta<typeof LogoWithText>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Medium: Story = {
  args: { size: 'medium' },
};

export const Large: Story = {
  args: { size: 'large' },
};

export const XLarge: Story = {
  args: { size: 'xLarge' },
};

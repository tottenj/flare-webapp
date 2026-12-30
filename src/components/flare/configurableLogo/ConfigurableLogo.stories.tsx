import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import ConfigurableLogo from './ConfigurableLogo';

const meta = {
  component: ConfigurableLogo,
} satisfies Meta<typeof ConfigurableLogo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithTagline: Story = {
  args: { showTagline: true },
};

export const IconOnly: Story = {
  args: { showWordmark: false },
};

// Narrow the viewport below 640px to see only the spark.
export const IconOnlyOnMobile: Story = {
  args: { iconOnlyOnMobile: true },
};

import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn } from 'storybook/test';
import HeroInput from './HeroInput';

const meta = {
  title: 'Inputs/Text Input',
  component: HeroInput,
  args: {
    label: 'Organization name',
    type: 'text',
    placeholder: 'Rainbow Collective',
    onChange: fn(),
  },
} satisfies Meta<typeof HeroInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText('Organization name');
    await userEvent.type(input, 'Pride Run Club');
    await expect(input).toHaveValue('Pride Run Club');
    await expect(args.onChange).toHaveBeenCalled();
  },
};

export const Password: Story = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: undefined,
    defaultValue: 'example-password',
  },
};

export const WithDescription: Story = {
  args: { description: 'Shown on your public profile.' },
};

export const Invalid: Story = {
  args: { errorMessage: 'Organization name is required' },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Organization name')).toBeInvalid();
    await expect(canvas.getByText('Organization name is required')).toBeVisible();
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Organization name')).toBeDisabled();
  },
};

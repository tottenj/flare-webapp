import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn } from 'storybook/test';
import EditProfilePictureButtonPresentational from './EditProfilePictureButtonPresentational';

const meta = {
  title: 'Buttons/Edit Profile Picture Button',
  component: EditProfilePictureButtonPresentational,
  args: {
    onChange: fn(),
    isDisabled: false,
  },
} satisfies Meta<typeof EditProfilePictureButtonPresentational>;

export default meta;
type Story = StoryObj<typeof meta>;

// The file input has no accessible name yet, so these find it by its element.
export const Default: Story = {
  play: async ({ args, canvasElement, userEvent }) => {
    const input = canvasElement.querySelector('input')!;
    await userEvent.upload(input, new File(['photo'], 'photo.png', { type: 'image/png' }));
    await expect(args.onChange).toHaveBeenCalledOnce();
  },
};

export const Disabled: Story = {
  args: { isDisabled: true },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('input')).toBeDisabled();
  },
};

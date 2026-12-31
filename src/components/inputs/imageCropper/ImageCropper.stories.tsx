import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { type ComponentProps, useState } from 'react';
import { expect, fn, screen, waitFor, within } from 'storybook/test';
import ImageCropper from './ImageCropper';

// Holds the image, the way a form does in the app.
function ImageCropperStory({
  value: initialValue,
  onChange,
  ...props
}: ComponentProps<typeof ImageCropper>) {
  const [value, setValue] = useState(initialValue);

  return (
    <ImageCropper
      {...props}
      value={value}
      onChange={(next) => {
        setValue(next);
        onChange(next);
      }}
    />
  );
}

// Three equal stripes, so the crop's position shows in its color.
async function createStripes() {
  const canvas = new OffscreenCanvas(3000, 1000);
  const context = canvas.getContext('2d')!;
  ['#ff0000', '#00ff00', '#0000ff'].forEach((color, index) => {
    context.fillStyle = color;
    context.fillRect(index * 1000, 0, 1000, 1000);
  });
  return new File([await canvas.convertToBlob()], 'stripes.png', { type: 'image/png' });
}

async function readImage(file: File) {
  const bitmap = await createImageBitmap(file);
  const context = new OffscreenCanvas(bitmap.width, bitmap.height).getContext('2d')!;
  context.drawImage(bitmap, 0, 0);
  const getColor = (x: number) => {
    const [red, green, blue] = context.getImageData(x, bitmap.height / 2, 1, 1).data;
    return red > 200 ? 'red' : green > 200 ? 'green' : blue > 200 ? 'blue' : 'other';
  };
  return {
    width: bitmap.width,
    height: bitmap.height,
    left: getColor(5),
    right: getColor(bitmap.width - 5),
  };
}

const meta = {
  component: ImageCropperStory,
  args: {
    label: 'Poster',
    aspect: 2 / 3,
    maxWidth: 300,
    onChange: fn(),
  },
} satisfies Meta<typeof ImageCropperStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  args: { description: 'JPEG, PNG or WebP.' },
};

export const Cropped: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.upload(canvas.getByLabelText('Poster'), await createStripes());
    // The dialog renders outside the story's canvas.
    const dialog = within(await screen.findByRole('dialog', { name: 'Crop image' }));
    const save = dialog.getByRole('button', { name: 'Use image' });
    await waitFor(() => expect(save).toBeEnabled());
    await userEvent.click(save);

    await expect(await canvas.findByAltText('Your cropped image')).toBeVisible();
    const file = (args.onChange as ReturnType<typeof fn>).mock.lastCall?.[0] as File;
    await expect(file.name).toBe('stripes.jpg');
    await expect(await readImage(file)).toEqual({
      width: 300,
      height: 450,
      left: 'green',
      right: 'green',
    });
    await waitFor(() => expect(canvas.getByRole('group', { name: 'Poster' })).toHaveFocus());
  },
};

export const Cancelled: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.upload(canvas.getByLabelText('Poster'), await createStripes());
    await userEvent.click(await screen.findByRole('button', { name: 'Cancel' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(args.onChange).not.toHaveBeenCalled();
    await expect(canvas.getByLabelText('Poster')).toBeVisible();
  },
};

export const Removed: Story = {
  play: async (context) => {
    await Cropped.play?.(context);
    const { args, canvas, userEvent } = context;
    await userEvent.click(await canvas.findByRole('button', { name: 'Remove' }));
    await expect(args.onChange).toHaveBeenLastCalledWith(null);
    await waitFor(() => expect(canvas.getByLabelText('Poster')).toHaveFocus());
  },
};

export const UnreadableFile: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const file = new File(['not an image'], 'broken.png', { type: 'image/png' });
    await userEvent.upload(canvas.getByLabelText('Poster'), file);
    await expect(await canvas.findByText(/couldn’t be opened/)).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(args.onChange).not.toHaveBeenCalled();
  },
};

export const Invalid: Story = {
  args: { errorMessage: 'Poster is required' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Poster is required')).toBeVisible();
  },
};

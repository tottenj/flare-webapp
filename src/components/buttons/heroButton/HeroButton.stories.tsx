import { Fragment } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn } from 'storybook/test';
import {
  buttonVariantClasses,
  type ButtonVariant,
} from '@/components/buttons/buttonVariantClasses';
import LinkButton from '@/components/buttons/linkButton/LinkButton';
import HeroButton from './HeroButton';

const meta = {
  title: 'Buttons/HeroButton',
  component: HeroButton,
  args: {
    children: 'Hero Button',
    onPress: fn(),
  },
} satisfies Meta<typeof HeroButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Hero Button' }));
    await expect(args.onPress).toHaveBeenCalledOnce();
  },
};

export const Danger: Story = {
  args: {
    children: 'Danger Hero Button',
    variant: 'danger',
  },
};

export const Disabled: Story = {
  args: { isDisabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Hero Button' })).toBeDisabled();
  },
};

// Each button sits beside its link version, which should look the same.
export const AllVariants: Story = {
  render: () => (
    <div className="grid w-fit grid-cols-3 gap-4">
      {(Object.keys(buttonVariantClasses) as ButtonVariant[]).map((variant) => (
        <Fragment key={variant}>
          <HeroButton variant={variant}>{variant}</HeroButton>
          <LinkButton href="/" variant={variant}>
            {variant} link
          </LinkButton>
          <HeroButton variant={variant} isDisabled>
            {variant} disabled
          </HeroButton>
        </Fragment>
      ))}
    </div>
  ),
};

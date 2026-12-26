import {
  buttonVariantClasses,
  type ButtonVariant,
} from '@/components/buttons/buttonVariantClasses';
import LinkButton from '@/components/buttons/linkButton/LinkButton';
import type { StoryObj, Meta } from '@storybook/react';
import { Fragment } from 'react';

import HeroButton from './HeroButton';

export default {
  component: HeroButton,
  title: 'Buttons/HeroButton',
} satisfies Meta<typeof HeroButton>;

type Story = StoryObj<typeof HeroButton>;

export const Default: Story = {
  args: {
    children: 'Hero Button',
  },
};

export const Danger: Story = {
  args: {
    children: 'Danger Hero Button',
    variant: 'danger',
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

import { buttonVariantClasses } from '@/components/buttons/buttonVariantClasses';
import { Button } from '@heroui/react';
import clsx from 'clsx';
import type { ComponentProps } from 'react';

export type HeroButtonProps = ComponentProps<typeof Button>;

export default function HeroButton({
  className,
  variant = 'primary',
  ...buttonProps
}: HeroButtonProps) {
  const variantClasses = buttonVariantClasses[variant];

  return (
    <Button
      {...buttonProps}
      variant={variant}
      className={
        typeof className === 'function'
          ? (state) => clsx(variantClasses, className(state))
          : clsx(variantClasses, className)
      }
    />
  );
}

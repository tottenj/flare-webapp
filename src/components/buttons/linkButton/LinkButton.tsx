import { buttonVariantClasses } from '@/components/buttons/buttonVariantClasses';
import { buttonVariants, type ButtonVariants } from '@heroui/styles';
import clsx from 'clsx';
import Link from 'next/link';
import type { ComponentProps } from 'react';

export type LinkButtonProps = ComponentProps<typeof Link> & ButtonVariants;

export default function LinkButton({
  className,
  fullWidth,
  isIconOnly,
  size,
  variant = 'primary',
  ...linkProps
}: LinkButtonProps) {
  return (
    <Link
      {...linkProps}
      className={buttonVariants({
        className: clsx(buttonVariantClasses[variant], className),
        fullWidth,
        isIconOnly,
        size,
        variant,
      })}
    />
  );
}

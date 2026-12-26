import { buttonVariantClasses } from '@/components/buttons/buttonVariantClasses';
import { Button } from '@heroui/react';
import { cn } from '@heroui/styles';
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
      // Button only joins class names, so merge here to let className override the variant.
      className={
        typeof className === 'function'
          ? (state) => cn(variantClasses, className(state)) ?? ''
          : cn(variantClasses, className)
      }
    />
  );
}

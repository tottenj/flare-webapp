import type { ButtonVariants } from '@heroui/styles';

export type ButtonVariant = NonNullable<ButtonVariants['variant']>;

// Button colors, shared by HeroButton and LinkButton. HeroUI handles size, focus and disabled styles.
// Both components merge these with a caller's className so the caller wins.
export const buttonVariantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-accent-foreground hover:bg-accent-hover active:bg-accent-hover data-pressed:bg-accent-hover',
  secondary:
    'bg-default text-accent-soft-foreground hover:bg-default-hover active:bg-default-hover data-pressed:bg-default-hover',
  tertiary:
    'bg-default text-default-foreground hover:bg-default-hover active:bg-default-hover data-pressed:bg-default-hover',
  outline:
    'border border-border bg-transparent text-default-foreground hover:bg-default/60 active:bg-default data-pressed:bg-default',
  ghost:
    'bg-transparent text-default-foreground hover:bg-default active:bg-default data-pressed:bg-default',
  danger:
    'bg-danger text-danger-foreground hover:bg-danger-hover active:bg-danger-hover data-pressed:bg-danger-hover',
  'danger-soft':
    'bg-danger-soft text-danger-soft-foreground hover:bg-danger-soft-hover active:bg-danger-soft-hover data-pressed:bg-danger-soft-hover',
};

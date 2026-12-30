'use client';

import { ToggleButton, ToggleButtonGroup } from '@heroui/react';
import { cn } from '@heroui/styles';
import type { ComponentProps } from 'react';

export type HeroToggleButtonGroupProps = ComponentProps<typeof ToggleButtonGroup>;
export type HeroToggleButtonProps = ComponentProps<typeof ToggleButton>;

// In dark mode the tertiary surface is the raised option's own color, so the track goes darker.
const groupClasses = 'bg-surface-tertiary dark:bg-background gap-1 rounded-lg p-1';
const buttonClasses =
  'text-muted data-[selected=true]:bg-segment data-[selected=true]:text-segment-foreground rounded-md bg-transparent data-[selected=true]:shadow-sm';

/** A segmented control: one track, with the chosen option raised. */
function HeroToggleButtonGroupRoot({ className, ...props }: HeroToggleButtonGroupProps) {
  return (
    <ToggleButtonGroup
      {...props}
      className={
        typeof className === 'function'
          ? (state) => cn(groupClasses, className(state)) ?? ''
          : cn(groupClasses, className)
      }
    />
  );
}

function HeroToggleButton({ className, ...props }: HeroToggleButtonProps) {
  return (
    <ToggleButton
      {...props}
      className={
        typeof className === 'function'
          ? (state) => cn(buttonClasses, className(state)) ?? ''
          : cn(buttonClasses, className)
      }
    />
  );
}

const HeroToggleButtonGroup = Object.assign(HeroToggleButtonGroupRoot, {
  Button: HeroToggleButton,
});

export default HeroToggleButtonGroup;

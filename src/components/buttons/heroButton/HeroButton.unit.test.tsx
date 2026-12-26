import { fireEvent, render, screen } from '@testing-library/react';
import type { ComponentProps } from 'react';

import HeroButton from './HeroButton';

jest.mock('@heroui/react', () => ({
  Button: ({
    variant,
    isDisabled,
    onPress,
    ...props
  }: ComponentProps<'button'> & {
    variant?: string;
    isDisabled?: boolean;
    onPress?: () => void;
  }) => <button {...props} data-variant={variant} disabled={isDisabled} onClick={onPress} />,
}));

describe('HeroButton', () => {
  it('forwards HeroUI props, children, and press handlers', () => {
    const onPress = jest.fn();
    render(
      <HeroButton variant="danger" type="submit" data-cy="delete-button" onPress={onPress}>
        Delete
      </HeroButton>
    );

    const button = screen.getByRole('button', { name: 'Delete' });
    expect(button).toHaveAttribute('data-variant', 'danger');
    expect(button).toHaveAttribute('data-cy', 'delete-button');
    expect(button).toHaveAttribute('type', 'submit');
    fireEvent.click(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('styles the variant and keeps the className it is given', () => {
    render(
      <HeroButton variant="danger" className="w-full">
        Delete
      </HeroButton>
    );
    expect(screen.getByRole('button', { name: 'Delete' })).toHaveClass('bg-danger', 'w-full');
  });

  it('lets className override the variant color', () => {
    render(
      <HeroButton variant="secondary" className="bg-accent">
        Save
      </HeroButton>
    );
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toHaveClass('bg-accent');
    expect(button).not.toHaveClass('bg-default');
  });

  it('is primary by default', () => {
    render(<HeroButton>Next</HeroButton>);
    expect(screen.getByRole('button', { name: 'Next' })).toHaveClass('bg-accent');
  });

  it('forwards the disabled state', () => {
    render(<HeroButton isDisabled>Cancel</HeroButton>);
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled();
  });
});

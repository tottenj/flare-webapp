import { expect } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/jest-globals';

import LinkButton from './LinkButton';

jest.mock('@heroui/styles', () => ({
  buttonVariants: ({ className, size }: { className?: string; size?: string }) =>
    `button button--${size ?? 'md'} ${className}`,
}));

describe('LinkButton', () => {
  it('renders a link with the variant, size and className it is given', () => {
    render(
      <LinkButton href="/events" variant="outline" size="lg" className="mt-4">
        Browse events
      </LinkButton>
    );

    const link = screen.getByRole('link', { name: 'Browse events' });
    expect(link).toHaveAttribute('href', '/events');
    expect(link).toHaveClass('button--lg', 'border-border', 'mt-4');
    expect(link).not.toHaveAttribute('variant');
    expect(link).not.toHaveAttribute('size');
  });

  it('is primary by default', () => {
    render(<LinkButton href="/events">Browse events</LinkButton>);
    expect(screen.getByRole('link', { name: 'Browse events' })).toHaveClass('bg-accent');
  });
});

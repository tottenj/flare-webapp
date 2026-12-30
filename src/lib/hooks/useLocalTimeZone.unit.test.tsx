import { render, screen } from '@testing-library/react';
import { useLocalTimeZone } from './useLocalTimeZone';

jest.mock('@internationalized/date', () => ({ getLocalTimeZone: () => 'America/Vancouver' }));

function ShowTimeZone() {
  return <p>{useLocalTimeZone()}</p>;
}

describe('useLocalTimeZone', () => {
  it('replaces the UTC the server rendered with the timezone of the browser', () => {
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
    const container = document.createElement('div');
    container.innerHTML = '<p>UTC</p>';
    document.body.append(container);

    render(<ShowTimeZone />, { container, hydrate: true });

    expect(screen.getByText('America/Vancouver')).toBeInTheDocument();
    // React reports a mismatch between the server and browser here.
    expect(consoleError).not.toHaveBeenCalled();
    consoleError.mockRestore();
  });
});

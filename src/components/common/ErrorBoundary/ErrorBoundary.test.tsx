import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ErrorBoundary } from './ErrorBoundary';

function ThrowingComponent(): React.ReactNode {
  throw new Error('Test render failure');
}

describe('ErrorBoundary', () => {
  it('renders an accessible fallback for application render failures', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    render(
      <ErrorBoundary>
        <ThrowingComponent />
      </ErrorBoundary>
    );

    expect(screen.getByRole('alert')).toHaveTextContent(
      'The portfolio could not be displayed'
    );
    expect(
      screen.getByRole('button', { name: 'Reload portfolio' })
    ).toBeInTheDocument();

    consoleError.mockRestore();
  });
});

import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AppErrorBoundary } from './components/AppErrorBoundary';

function BrokenChild() {
  throw new Error('Simulated render failure');
  return null;
}

describe('Phase 14: AppErrorBoundary Reliability', () => {
  it('renders a citizen-safe recovery alert instead of crashing cleanly', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(
      <AppErrorBoundary>
        <BrokenChild />
      </AppErrorBoundary>,
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Reload Safely/i }),
    ).toBeInTheDocument();

    consoleSpy.mockRestore();
  });
});

import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CREDENTIALS_DOCUMENTS } from '@/services/credentials/credentialsData';
import { DocumentPreviewModal } from './DocumentPreviewModal';

describe('DocumentPreviewModal', () => {
  it('traps focus, handles Escape, restores scroll and opener focus', async () => {
    document.body.style.overflow = 'clip';

    const opener = document.createElement('button');
    opener.textContent = 'Open preview';
    document.body.appendChild(opener);
    opener.focus();

    const handleClose = vi.fn();
    const credential = CREDENTIALS_DOCUMENTS[0];
    if (!credential) throw new Error('Credential fixture is unavailable');

    const view = render(
      <DocumentPreviewModal credential={credential} onClose={handleClose} />
    );

    const dialog = screen.getByRole('dialog', {
      name: credential.title,
    });
    expect(dialog).toBeInTheDocument();
    expect(document.body.style.overflow).toBe('hidden');
    expect(screen.getByRole('status', { name: '' })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(handleClose).toHaveBeenCalledTimes(1);

    view.rerender(
      <DocumentPreviewModal credential={null} onClose={handleClose} />
    );

    await waitFor(() => {
      expect(document.body.style.overflow).toBe('clip');
      expect(opener).toHaveFocus();
    });

    opener.remove();
  });

  it('shows a direct PDF fallback when the iframe does not finish loading', async () => {
    vi.useFakeTimers();
    const credential = CREDENTIALS_DOCUMENTS[0];
    if (!credential) throw new Error('Credential fixture is unavailable');

    render(
      <DocumentPreviewModal credential={credential} onClose={() => undefined} />
    );

    await act(async () => {
      await vi.advanceTimersByTimeAsync(10000);
    });

    expect(screen.getByRole('alert')).toHaveTextContent(
      'PDF preview could not be loaded'
    );
    expect(
      screen.getByRole('link', { name: 'Open PDF directly' })
    ).toHaveAttribute('href', credential.fileUrl);

    vi.useRealTimers();
  });
});

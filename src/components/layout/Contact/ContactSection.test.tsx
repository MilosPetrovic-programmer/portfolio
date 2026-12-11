import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ContactSection } from './ContactSection';

describe('ContactSection', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('keeps the copy action as a button and the email action as a fitting link', () => {
    const { container } = render(<ContactSection />);
    const email = screen.getByText('milos.petrovic.programer@gmail.com');
    const emailRow = email.parentElement;
    const copyButton = screen.getByRole('button', {
      name: 'Copy email address',
    });
    const sendEmailLink = screen.getByRole('link', { name: 'Send Email' });

    expect(emailRow).toHaveClass('min-w-0', 'flex-wrap');
    expect(email).toHaveClass('min-w-0', 'break-all');
    expect(copyButton.tagName).toBe('BUTTON');
    expect(sendEmailLink).toHaveAttribute(
      'href',
      'mailto:milos.petrovic.programer@gmail.com'
    );
    expect(sendEmailLink.tagName).toBe('A');
    expect(container.querySelectorAll('a button, button a')).toHaveLength(0);
  });

  it('continues to copy the email and announce success', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    render(<ContactSection />);

    fireEvent.click(screen.getByRole('button', { name: 'Copy email address' }));

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent('Email address copied.');
    });
    expect(writeText).toHaveBeenCalledWith(
      'milos.petrovic.programer@gmail.com'
    );
  });
});

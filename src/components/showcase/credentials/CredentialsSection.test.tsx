import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CredentialsSection } from './CredentialsSection';

describe('CredentialsSection', () => {
  it('uses accurate document labels and preserves preview and download links', () => {
    const { container } = render(<CredentialsSection />);

    const thesisHeading = screen.getByRole('heading', {
      name: /Master's Thesis: Development of a Web Application for Classroom Reservation/,
    });
    expect(thesisHeading).toBeInTheDocument();
    expect(
      screen.getAllByText("Master's Thesis", { selector: 'span' })
    ).toHaveLength(2);
    expect(
      screen.getByRole('heading', { name: 'Recommendation Letter' })
    ).toBeInTheDocument();
    expect(
      screen.getByText('Recommendation Letter', { selector: 'span' })
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/Master's Degree Verification|Executive Endorsement/i)
    ).not.toBeInTheDocument();

    expect(
      screen.getByRole('link', { name: /Download Master's Thesis/i })
    ).toHaveAttribute('href', '/Master_Thesis_Milos_Petrovic.pdf');
    expect(
      screen.getByRole('link', { name: /Download Recommendation Letter/i })
    ).toHaveAttribute('href', '/Recommendation_Letter_Shindiri.pdf');

    const previewButtons = screen.getAllByRole('button', {
      name: 'View PDF Preview',
    });
    const thesisPreviewButton = previewButtons[0];
    if (!thesisPreviewButton) {
      throw new Error('Master thesis preview button was not rendered');
    }

    fireEvent.click(thesisPreviewButton);
    const dialog = screen.getByRole('dialog', {
      name: thesisHeading.textContent ?? '',
    });
    expect(dialog).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Download document file' })
    ).toHaveAttribute('href', '/Master_Thesis_Milos_Petrovic.pdf');
    expect(container.querySelectorAll('a button, button a')).toHaveLength(0);
  });
});

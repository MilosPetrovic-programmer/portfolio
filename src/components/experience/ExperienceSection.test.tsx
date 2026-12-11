import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ExperienceSection } from './ExperienceSection';

describe('ExperienceSection', () => {
  it('presents the internship details and concise contributions', () => {
    render(<ExperienceSection />);

    const experience = screen.getByRole('article', {
      name: 'Front-end Developer Intern',
    });

    expect(within(experience).getByText('Shindiri Studio')).toBeInTheDocument();
    expect(within(experience).getByText('Niš, Serbia')).toBeInTheDocument();
    expect(within(experience).getByText('July 2025')).toHaveAttribute(
      'dateTime',
      '2025-07'
    );
    expect(within(experience).getByText('April 2026')).toHaveAttribute(
      'dateTime',
      '2026-04'
    );
    expect(within(experience).getAllByRole('listitem')).toHaveLength(3);
    expect(experience).toHaveTextContent(/LightningJS 2, LightningJS 3, and Blits/);
    expect(experience).toHaveTextContent(/React and TypeScript/);
    expect(experience).toHaveTextContent(/TMDB REST API/);
  });
});

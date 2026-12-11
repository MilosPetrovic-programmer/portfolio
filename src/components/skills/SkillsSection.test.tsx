import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SkillsSection } from './SkillsSection';

describe('SkillsSection', () => {
  it('groups technologies by area and distinguishes where they were used', () => {
    render(<SkillsSection />);

    const expectedCategories = [
      {
        title: 'Frontend Development',
        technologies: ['React', 'TypeScript', 'SolidJS', 'styled-components'],
      },
      {
        title: 'Smart TV Development',
        technologies: [
          'LightningJS 2',
          'LightningJS 3',
          'Blits',
          'Norigin Spatial Navigation',
        ],
      },
      {
        title: 'API & Data',
        technologies: [
          'TanStack Query',
          'TanStack Table',
          'Axios',
          'REST APIs',
          'TMDB REST API',
        ],
      },
      {
        title: 'Backend & Database',
        technologies: ['PHP', 'MySQL / MariaDB', 'SQL'],
      },
      {
        title: 'Platform & Development Tools',
        technologies: ['Tizen Studio', 'webOS TV CLI', 'Git'],
      },
      {
        title: 'Additional Practical Familiarity',
        technologies: ['JavaScript', 'HTML', 'CSS', 'Python'],
      },
    ] as const;

    for (const category of expectedCategories) {
      const article = screen.getByRole('article', { name: category.title });
      for (const technology of category.technologies) {
        expect(within(article).getByText(technology)).toBeInTheDocument();
      }
    }

    expect(
      within(
        screen.getByRole('article', { name: 'Smart TV Development' })
      ).getByText('Professional internship.')
    ).toBeVisible();
    expect(
      within(
        screen.getByRole('article', { name: 'Backend & Database' })
      ).getByText('Master’s project.')
    ).toBeVisible();

    const additionalCategory = screen.getByRole('article', {
      name: 'Additional Practical Familiarity',
    });
    expect(
      within(additionalCategory).getByText(
        'Additional technologies listed in the CV.'
      )
    ).toBeVisible();
    expect(within(additionalCategory).getByText('Python')).toBeInTheDocument();
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
  });
});

import React from 'react';
import { Card } from '@/components/common/Card';

interface SkillCategory {
  readonly id: string;
  readonly title: string;
  readonly context: string;
  readonly technologies: readonly string[];
}

const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'frontend-development',
    title: 'Frontend Development',
    context: 'Professional internship; React and TypeScript also used in the master’s project.',
    technologies: ['React', 'TypeScript', 'SolidJS', 'styled-components'],
  },
  {
    id: 'smart-tv-development',
    title: 'Smart TV Development',
    context: 'Professional internship.',
    technologies: [
      'LightningJS 2',
      'LightningJS 3',
      'Blits',
      'Norigin Spatial Navigation',
    ],
  },
  {
    id: 'api-data',
    title: 'API & Data',
    context: 'Professional internship; TanStack Query also used in the master’s project.',
    technologies: [
      'TanStack Query',
      'TanStack Table',
      'Axios',
      'REST APIs',
      'TMDB REST API',
    ],
  },
  {
    id: 'backend-database',
    title: 'Backend & Database',
    context: 'Master’s project.',
    technologies: ['PHP', 'MySQL / MariaDB', 'SQL'],
  },
  {
    id: 'platform-tools',
    title: 'Platform & Development Tools',
    context: 'Professional internship.',
    technologies: ['Tizen Studio', 'webOS TV CLI', 'Git'],
  },
  {
    id: 'additional-familiarity',
    title: 'Additional Practical Familiarity',
    context: 'Additional technologies listed in the CV.',
    technologies: ['JavaScript', 'HTML', 'CSS', 'Python'],
  },
];

export const SkillsSection: React.FC = () => {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {SKILL_CATEGORIES.map((category) => (
        <Card key={category.id} variant="surface" className="p-5">
          <article aria-labelledby={category.id} className="h-full">
            <h3
              id={category.id}
              className="text-base font-bold text-foreground"
            >
              {category.title}
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              {category.context}
            </p>
            <ul
              aria-label={`${category.title} technologies`}
              className="mt-4 flex flex-wrap gap-2"
            >
              {category.technologies.map((technology) => (
                <li
                  key={technology}
                  className="rounded-md border border-border/70 bg-background/70 px-2.5 py-1 text-xs font-mono text-foreground"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </article>
        </Card>
      ))}
    </div>
  );
};

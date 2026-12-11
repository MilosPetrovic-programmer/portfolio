import React from 'react';
import { Card } from '@/components/common/Card';

const CONTRIBUTIONS: readonly string[] = [
  'Contributed to Smart TV application development using LightningJS 2, LightningJS 3, and Blits.',
  'Built streaming web application interfaces with React and TypeScript.',
  'Integrated third-party APIs, including the TMDB REST API, and designed reusable frontend components.',
];

export const ExperienceSection: React.FC = () => {
  return (
    <Card variant="surface" className="p-5 sm:p-6">
      <article aria-labelledby="shindiri-experience-role">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3
              id="shindiri-experience-role"
              className="text-lg font-bold text-foreground"
            >
              Front-end Developer Intern
            </h3>
            <p className="mt-1 font-medium text-primary">Shindiri Studio</p>
          </div>

          <p className="text-sm text-muted-foreground sm:text-right">
            <span>Niš, Serbia</span>
            <span className="mx-2" aria-hidden="true">•</span>
            <time dateTime="2025-07">July 2025</time>
            <span aria-hidden="true"> – </span>
            <time dateTime="2026-04">April 2026</time>
          </p>
        </header>

        <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-primary">
          {CONTRIBUTIONS.map((contribution) => (
            <li key={contribution}>{contribution}</li>
          ))}
        </ul>
      </article>
    </Card>
  );
};

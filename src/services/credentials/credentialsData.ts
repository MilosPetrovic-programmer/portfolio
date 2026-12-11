import type { CredentialDocument } from '@/types/credentials';

export const CREDENTIALS_DOCUMENTS: readonly CredentialDocument[] = [
  {
    id: 'master-thesis',
    title: "Master's Thesis: Development of a Web Application for Classroom Reservation",
    subtitle: 'Razvoj veb aplikacije za rezervaciju učionica (EduScheduler / Studentski Raspored)',
    issuer: 'Academy of Applied Technical Studies Belgrade (ATVSS)',
    date: '2026',
    fileUrl: '/Master_Thesis_Milos_Petrovic.pdf',
    downloadFilename: 'Master_Thesis_Milos_Petrovic.pdf',
    description:
      "Completed master's thesis on a classroom reservation and scheduling web application with a React 19/TypeScript frontend, PHP 8.2 backend, and MariaDB 10.4 database.",
    tags: ["Master's Thesis", 'React 19', 'TypeScript', 'PHP 8.2', 'MariaDB 10.4'],
    badge: "Master's Thesis",
  },
  {
    id: 'recommendation-letter',
    title: 'Recommendation Letter',
    subtitle: 'Professional Reference',
    issuer: 'Shindiri Studio',
    date: '2026',
    fileUrl: '/Recommendation_Letter_Shindiri.pdf',
    downloadFilename: 'Recommendation_Letter_Shindiri.pdf',
    description: 'Recommendation letter provided by Shindiri Studio.',
    tags: ['Shindiri Studio', 'Professional Reference'],
    badge: 'Recommendation Letter',
  },
];

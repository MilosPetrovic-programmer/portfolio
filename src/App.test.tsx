import { describe, it, expect } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { vi } from 'vitest';
import { App } from './App';

describe('App portfolio root component', () => {
  it('renders personal identity, degree, and direct action links', async () => {
    render(<App />);

    // Name & positioning
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Miloš Petrović/i,
      })
    ).toBeInTheDocument();

    expect(screen.getByText("Master's Graduate")).toBeInTheDocument();
    expect(
      screen.getByText(/Junior Frontend Developer \| React, TypeScript & Smart TV/)
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /Looking for Junior Frontend Developer \/ Junior Web Developer opportunities/
      )
    ).toBeInTheDocument();

    // Direct Action Links
    const cvLink = screen.getByRole('link', { name: /Download CV/i });
    expect(cvLink).toHaveAttribute('href', '/Milos_Petrovic_CV.pdf');

    const githubLinks = screen.getAllByRole('link', { name: /GitHub/i });
    expect(githubLinks[0]).toHaveAttribute(
      'href',
      'https://github.com/MilosPetrovic-programmer'
    );

    const linkedinLinks = screen.getAllByRole('link', { name: /LinkedIn/i });
    expect(linkedinLinks[0]).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/milos-petrovic-programmer/'
    );

    await waitFor(() => {
      expect(
        screen.getByRole('heading', {
          level: 2,
          name: /Academic & Professional Credentials/i,
        })
      ).toBeInTheDocument();
    });
  });

  it('renders hero actions as styled links without nested interactive elements', async () => {
    const { container } = render(<App />);
    const cvLink = screen.getByRole('link', { name: /Download CV/i });

    expect(cvLink.tagName).toBe('A');
    expect(cvLink).toHaveClass('focus-visible:ring-2', 'hover:bg-primary/90');
    expect(container.querySelectorAll('a button, button a')).toHaveLength(0);
    await screen.findByText(/Veb Programiranje \(Predavanja\)/);
    expect(container.querySelectorAll('a button, button a')).toHaveLength(0);
  });

  it('uses junior developer positioning in the hero, contact section, and footer', async () => {
    render(<App />);
    await screen.findByText(/Veb Programiranje \(Predavanja\)/);

    const heroSection = screen
      .getByRole('heading', { level: 1, name: /Miloš Petrović/i })
      .closest('section');
    const contactSection = screen
      .getByRole('heading', { level: 2, name: 'Direct Contact & Opportunities' })
      .closest('section');
    const footer = screen.getByRole('contentinfo');

    if (!(heroSection instanceof HTMLElement)) {
      throw new Error('Hero section was not rendered');
    }
    if (!(contactSection instanceof HTMLElement)) {
      throw new Error('Contact section was not rendered');
    }

    expect(
      within(contactSection).getByText(
        'Open to Junior Frontend Developer / Junior Web Developer roles'
      )
    ).toBeInTheDocument();
    expect(
      within(contactSection).getByRole('heading', { name: "Let's Connect" })
    ).toBeInTheDocument();

    [heroSection, contactSection, footer].forEach((section) => {
      expect(section).not.toHaveTextContent(/\b(senior|architect)\b/i);
    });
  });

  it('integrates the experience and technical skills sections into the page', async () => {
    render(<App />);
    await screen.findByText(/Veb Programiranje \(Predavanja\)/);

    const experienceHeading = screen.getByRole('heading', {
      level: 2,
      name: 'Experience',
    });
    const skillsHeading = screen.getByRole('heading', {
      level: 2,
      name: 'Technical Skills',
    });

    expect(experienceHeading.closest('section')).toHaveAttribute(
      'id',
      'experience'
    );
    expect(skillsHeading.closest('section')).toHaveAttribute('id', 'skills');
    expect(
      screen.getByRole('link', { name: 'Experience' })
    ).toHaveAttribute('href', '#experience');
    expect(screen.getByRole('link', { name: 'Skills' })).toHaveAttribute(
      'href',
      '#skills'
    );
  });

  it('renders academic credentials cards with preview and download options', async () => {
    render(<App />);

    expect(
      screen.getByText(/Development of a Web Application for Classroom Reservation/i)
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { name: 'Recommendation Letter' })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', { name: /Download Master's Thesis/i })
    ).toHaveAttribute('href', '/Master_Thesis_Milos_Petrovic.pdf');

    expect(
      screen.getByRole('link', { name: /Download Recommendation Letter/i })
    ).toHaveAttribute('href', '/Recommendation_Letter_Shindiri.pdf');

    expect(
      screen.queryByText(/Master's Degree Verification|Executive Endorsement/i)
    ).not.toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText(/Amfiteatar A1/i)).toBeInTheDocument();
    });
  });

  it('renders the EduScheduler portfolio demo and React TV navigation demo', async () => {
    render(<App />);

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: 'EduScheduler Portfolio Demo' })
      ).toBeInTheDocument();
      expect(screen.getByText(/Amfiteatar A1/i)).toBeInTheDocument();
      expect(
        screen.getByText(/not real institutional bookings/i)
      ).toBeInTheDocument();
    });

    const tvSectionHeading = screen.getByRole('heading', {
      level: 2,
      name: /Smart TV Navigation Demo — React/i,
    });
    const tvSection = tvSectionHeading.closest('section');
    expect(tvSection).not.toBeNull();
    if (!tvSection) throw new Error('TV emulator section was not rendered');

    const tvSectionQueries = within(tvSection);
    expect(
      tvSectionQueries.getByText(/professional experience with LightningJS 2\/3, Blits, and SolidJS/i)
    ).toBeInTheDocument();
    expect(
      tvSectionQueries.getByText(/the demo itself uses React and does not run on TV hardware/i)
    ).toBeInTheDocument();
    expect(
      tvSectionQueries.getByRole('heading', {
        level: 4,
        name: /Venom: The Last Dance/i,
      })
    ).toBeInTheDocument();

    const emulator = tvSectionQueries.getByRole('group', {
      name: /Smart TV emulator/i,
    });
    emulator.focus();
    fireEvent.keyDown(emulator, { key: 'ArrowRight' });
    expect(
      tvSectionQueries.getByRole('heading', {
        level: 4,
        name: /The Wild Robot/i,
      })
    ).toBeInTheDocument();

    const subjectInput = screen.getByRole('textbox', {
      name: /Predmet \/ Aktivnost/i,
    });
    fireEvent.keyDown(subjectInput, { key: 'ArrowRight' });
    expect(
      tvSectionQueries.getByRole('heading', {
        level: 4,
        name: /The Wild Robot/i,
      })
    ).toBeInTheDocument();
  });

  it('announces EduScheduler conflict and TV selection notifications', async () => {
    render(<App />);

    fireEvent.click(
      screen.getByRole('button', { name: /Simuliraj demo konflikt/i })
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Rezerviši Termin/i })
    );

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        /Simulirani konflikt/
      );
      expect(screen.getByRole('alert')).toHaveTextContent(
        'Sample reservation'
      );
      expect(screen.getByRole('alert')).toHaveTextContent(
        /sample schedule is unchanged/
      );
    });

    const tvSectionHeading = screen.getByRole('heading', {
      level: 2,
      name: /Smart TV Navigation Demo — React/i,
    });
    const tvSection = tvSectionHeading.closest('section');
    expect(tvSection).not.toBeNull();
    if (!tvSection) throw new Error('TV emulator section was not rendered');

    fireEvent.click(
      within(tvSection).getByRole('button', { name: 'Remote OK Select' })
    );
    expect(within(tvSection).getByRole('status')).toHaveTextContent(
      'Pokretanje'
    );
  });

  it('distinguishes the completed original project from the simplified portfolio demo', async () => {
    render(<App />);

    const projectHeading = screen.getByRole('heading', {
      level: 2,
      name: 'EduScheduler: Classroom Reservations & Scheduling',
    });
    const projectSection = projectHeading.closest('section');

    if (!(projectSection instanceof HTMLElement)) {
      throw new Error('EduScheduler project section was not rendered');
    }

    await screen.findAllByText('Sample Professor');
    expect(projectSection).toHaveTextContent(
      /completed master's project is a classroom-reservation and scheduling web application/i
    );
    expect(projectSection).toHaveTextContent(
      /React 19\/TypeScript frontend, PHP 8\.2 backend, and MariaDB 10\.4 database/i
    );
    expect(projectSection).toHaveTextContent(
      /classroom selection, timetable viewing, reservation management, and administrative functions/i
    );
    expect(projectSection).toHaveTextContent(
      /not connected to the original backend or database/i
    );
    expect(projectSection).toHaveTextContent(
      /not real institutional bookings/i
    );
  });

  it('provides clear clipboard feedback through the fallback path', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: vi.fn().mockRejectedValue(new Error('Clipboard denied')),
      },
    });
    Object.defineProperty(document, 'execCommand', {
      configurable: true,
      value: vi.fn(() => true),
    });

    render(<App />);

    fireEvent.click(
      screen.getByRole('button', { name: 'Copy email address' })
    );

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(
        'Email address copied using fallback.'
      );
    });
  });
});

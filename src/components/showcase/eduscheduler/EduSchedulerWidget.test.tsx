import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { reservationService } from '@/services/eduscheduler/reservationService';
import { EduSchedulerWidget } from './EduSchedulerWidget';

describe('EduSchedulerWidget', () => {
  beforeEach(() => {
    reservationService.resetToDefaults();
  });

  it('identifies the in-memory schedule as sample data, not a live institutional system', async () => {
    render(<EduSchedulerWidget />);

    expect(
      screen.getByRole('heading', { name: 'EduScheduler Portfolio Demo' })
    ).toBeInTheDocument();
    expect(screen.getByText('Sample schedule')).toBeInTheDocument();
    expect(
      screen.getByText(/not real institutional bookings/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/not connected to the original PHP backend or MariaDB database/i)
    ).toBeInTheDocument();
    expect(await screen.findAllByText('Sample Professor')).not.toHaveLength(0);
    expect(
      screen.queryByText(/Prof\. Miloš Petrović|Prof\. dr Milan Simić|Jovan Marković/)
    ).not.toBeInTheDocument();
  });

  it('marks Serbian controls with their language for assistive technology', async () => {
    render(<EduSchedulerWidget />);
    await screen.findAllByText('Sample Professor');

    expect(screen.getByText('Resetuj Raspored')).toHaveAttribute(
      'lang',
      'sr-Latn'
    );
    expect(screen.getByLabelText('Predmet / Aktivnost:')).toHaveAttribute(
      'lang',
      'sr-Latn'
    );
    expect(screen.getByText('Simuliraj demo konflikt')).toHaveAttribute(
      'lang',
      'sr-Latn'
    );
    expect(screen.getByText('Rezerviši Termin')).toHaveAttribute(
      'lang',
      'sr-Latn'
    );
  });

  it('marks the Serbian conflict message and event title with their language', async () => {
    render(<EduSchedulerWidget />);
    await screen.findAllByText('Sample Professor');

    fireEvent.click(screen.getByRole('button', { name: 'Simuliraj demo konflikt' }));
    fireEvent.click(screen.getByRole('button', { name: 'Rezerviši Termin' }));

    const conflictAlert = await screen.findByRole('alert');
    expect(conflictAlert).toHaveClass('text-red-700', 'dark:text-red-300');
    expect(conflictAlert.querySelector('span[lang="sr-Latn"]')).toBeInTheDocument();
    expect(conflictAlert.querySelector('strong[lang="sr-Latn"]')).toBeInTheDocument();
  });

  it('uses theme-specific contrast colors for successful booking feedback', async () => {
    render(<EduSchedulerWidget />);
    await screen.findAllByText('Sample Professor');

    fireEvent.click(screen.getByRole('button', { name: /U1 Slobodna/ }));
    fireEvent.click(
      await screen.findByRole('button', {
        name: 'Izaberi Ponedeljak, 08:15 - 10:00',
      })
    );
    fireEvent.click(screen.getByRole('button', { name: 'Rezerviši Termin' }));

    const successMessage = await screen.findByText(/Uspešno rezervisana/);
    expect(successMessage.parentElement).toHaveClass(
      'text-emerald-700',
      'dark:text-emerald-500'
    );
  });
});

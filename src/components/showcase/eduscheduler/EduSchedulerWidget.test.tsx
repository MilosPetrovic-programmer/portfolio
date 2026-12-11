import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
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
});

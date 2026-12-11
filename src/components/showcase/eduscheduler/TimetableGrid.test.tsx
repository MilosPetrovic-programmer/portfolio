import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  INITIAL_ATVSS_RESERVATIONS,
  TIMETABLE_PERIODS,
  WEEK_DAYS,
} from '@/services/eduscheduler/reservationService';
import { TimetableGrid } from './TimetableGrid';

describe('TimetableGrid', () => {
  it('keeps the time column sticky and displays the selected context', () => {
    const handleSlotSelection = vi.fn();
    const selectedPeriod = TIMETABLE_PERIODS[1];
    if (!selectedPeriod) throw new Error('Timetable period fixture is missing');

    render(
      <TimetableGrid
        weekDays={WEEK_DAYS}
        periods={TIMETABLE_PERIODS}
        reservations={[]}
        selectedRoomName="A1"
        selectedDay="Ponedeljak"
        selectedPeriod={selectedPeriod}
        onSelectSlot={handleSlotSelection}
      />
    );

    const tableRegion = screen.getByRole('region', {
      name: /Weekly timetable/i,
    });
    expect(screen.getByRole('table')).toHaveAttribute('lang', 'sr-Latn');
    expect(screen.getByText(/Nedeljni Raspored Nastave/)).toHaveAttribute(
      'lang',
      'sr-Latn'
    );
    expect(tableRegion).toHaveClass('overflow-x-auto', 'overscroll-x-contain');
    expect(tableRegion).not.toHaveClass('touch-pan-x');
    expect(screen.getByRole('columnheader', { name: 'Vreme' })).toHaveClass(
      'sticky',
      'left-0'
    );
    expect(screen.getByText('A1', { selector: 'p span' })).toBeInTheDocument();
    expect(
      screen.getByText(
        (_, element) =>
          element?.tagName === 'STRONG' &&
          element.textContent?.includes('Ponedeljak') === true
      )
    ).toHaveTextContent('10:15 - 12:00');

    expect(screen.getByText('✓ Izabrano')).toHaveClass(
      'text-blue-700',
      'dark:text-blue-300'
    );

    const availableLabel = screen.getAllByText('Slobodno')[0];
    if (!availableLabel) throw new Error('Expected available timetable slots');
    expect(availableLabel).toHaveClass(
      'text-emerald-700',
      'dark:text-emerald-400'
    );

    const selectedSlot = screen.getByRole('button', {
      name: 'Izaberi Utorak, 10:15 - 12:00',
    });
    fireEvent.click(selectedSlot);
    expect(handleSlotSelection).toHaveBeenCalledWith(
      'Utorak',
      selectedPeriod
    );
  });

  it('shows the swipe hint only while the table overflows horizontally', () => {
    const selectedPeriod = TIMETABLE_PERIODS[1];
    if (!selectedPeriod) throw new Error('Timetable period fixture is missing');

    render(
      <TimetableGrid
        weekDays={WEEK_DAYS}
        periods={TIMETABLE_PERIODS}
        reservations={[]}
        selectedRoomName="A1"
        selectedDay="Ponedeljak"
        selectedPeriod={selectedPeriod}
        onSelectSlot={() => undefined}
      />
    );

    const tableRegion = screen.getByRole('region', {
      name: /Weekly timetable/i,
    });
    Object.defineProperty(tableRegion, 'clientWidth', {
      configurable: true,
      value: 300,
    });
    Object.defineProperty(tableRegion, 'scrollWidth', {
      configurable: true,
      value: 700,
    });
    fireEvent(window, new Event('resize'));
    expect(screen.getByText('Swipe to view more')).toBeInTheDocument();

    Object.defineProperty(tableRegion, 'clientWidth', {
      configurable: true,
      value: 800,
    });
    fireEvent(window, new Event('resize'));
    expect(screen.queryByText('Swipe to view more')).not.toBeInTheDocument();
  });

  it('marks the English professor placeholder with its own language', () => {
    const reservation = INITIAL_ATVSS_RESERVATIONS[0];
    const selectedPeriod = TIMETABLE_PERIODS[0];
    if (!reservation || !selectedPeriod) {
      throw new Error('Timetable fixtures are missing');
    }

    render(
      <TimetableGrid
        weekDays={WEEK_DAYS}
        periods={TIMETABLE_PERIODS}
        reservations={[reservation]}
        selectedRoomName={reservation.roomName}
        selectedDay={reservation.day}
        selectedPeriod={selectedPeriod}
        onSelectSlot={() => undefined}
      />
    );

    expect(screen.getByText('Sample Professor')).toHaveAttribute(
      'lang',
      'en'
    );
  });

  it('uses accessible theme-specific text colors for both reservation states', () => {
    const occupiedReservation = INITIAL_ATVSS_RESERVATIONS[0];
    const reservedReservation = INITIAL_ATVSS_RESERVATIONS[2];
    const selectedPeriod = TIMETABLE_PERIODS[0];
    if (!occupiedReservation || !reservedReservation || !selectedPeriod) {
      throw new Error('Timetable fixtures are missing');
    }

    render(
      <TimetableGrid
        weekDays={WEEK_DAYS}
        periods={TIMETABLE_PERIODS}
        reservations={[occupiedReservation, reservedReservation]}
        selectedRoomName={occupiedReservation.roomName}
        selectedDay={occupiedReservation.day}
        selectedPeriod={selectedPeriod}
        onSelectSlot={() => undefined}
      />
    );

    expect(
      screen.getByText(occupiedReservation.title).parentElement
    ).toHaveClass('text-rose-700', 'dark:text-rose-500');
    expect(
      screen.getByText(reservedReservation.title).parentElement
    ).toHaveClass('text-cyan-800', 'dark:text-cyan-400');
    screen.getAllByText('Sample Professor').forEach((professor) => {
      expect(professor.parentElement).not.toHaveClass('opacity-80');
    });
  });
});

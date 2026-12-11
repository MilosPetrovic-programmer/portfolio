import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { useEduScheduler } from './useEduScheduler';
import {
  reservationService,
  TIMETABLE_PERIODS,
} from '@/services/eduscheduler/reservationService';
import { toRoomId } from '@/types/eduscheduler';

describe('useEduScheduler hook', () => {
  beforeEach(() => {
    reservationService.resetToDefaults();
  });

  it('initializes with default ATVSS room and floors', async () => {
    const { result } = renderHook(() => useEduScheduler());

    await waitFor(() => {
      expect(result.current.selectedRoom.name).toBe('Amfiteatar A1');
      expect(result.current.activeFloor).toBe('I Sprat');
      expect(result.current.selectedDay).toBe('Ponedeljak');
    });
  });

  it('switches floors and rooms cleanly', async () => {
    const { result } = renderHook(() => useEduScheduler());

    await act(async () => {
      result.current.setActiveFloor('II Sprat');
    });

    await waitFor(() => {
      expect(result.current.activeFloor).toBe('II Sprat');
      expect(result.current.selectedRoom.floor).toBe('II Sprat');
    });

    await act(async () => {
      result.current.setSelectedRoomId(toRoomId('room-u203'));
    });

    await waitFor(() => {
      expect(result.current.selectedRoom.id).toBe(toRoomId('room-u203'));
      expect(result.current.selectedRoom.name).toBe('Laboratorija U203');
    });
  });

  it('selects a day and period and completes a reservation', async () => {
    const { result } = renderHook(() => useEduScheduler());
    const selectedPeriod = TIMETABLE_PERIODS[2];
    if (!selectedPeriod) throw new Error('Timetable period fixture is missing');

    await waitFor(() => {
      expect(result.current.selectedRoom.name).toBe('Amfiteatar A1');
    });

    await act(async () => {
      result.current.setSelectedDay('Utorak');
      result.current.setSelectedPeriod(selectedPeriod);
    });

    expect(result.current.selectedDay).toBe('Utorak');
    expect(result.current.selectedPeriod.id).toBe(selectedPeriod.id);

    let didBook = false;
    await act(async () => {
      didBook = await result.current.bookSlot(
        'Test reservation',
        'Sample Professor'
      );
    });

    expect(didBook).toBe(true);
    expect(
      result.current.reservations.some(
        (reservation) =>
          reservation.title === 'Test reservation' &&
          reservation.day === 'Utorak' &&
          reservation.startHour === selectedPeriod.startHour
      )
    ).toBe(true);
  });

  it('rolls back optimistic reservation when 409 conflict is simulated', async () => {
    const { result } = renderHook(() => useEduScheduler());

    await act(async () => {
      result.current.toggleSimulateConflict();
    });

    expect(result.current.isSimulatingConflict).toBe(true);

    let success = true;
    await act(async () => {
      success = await result.current.bookSlot('Test Predmet', 'Sample Professor');
    });

    expect(success).toBe(false);
    expect(result.current.conflictError).not.toBeNull();
    expect(result.current.conflictError?.title).toBe('Sample reservation');
  });
});

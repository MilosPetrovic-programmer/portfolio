import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { reservationService } from './reservationService';
import { toRoomId, type CreateBookingPayload } from '@/types/eduscheduler';

describe('reservationService', () => {
  beforeEach(() => {
    vi.useRealTimers();
    reservationService.resetToDefaults();
  });

  afterEach(() => {
    vi.useRealTimers();
    reservationService.resetToDefaults();
  });

  it('seeds only neutral sample identities', async () => {
    const reservations = await reservationService.getAllReservations();

    expect(reservations.length).toBeGreaterThan(0);
    expect(
      reservations.every(
        (reservation) => reservation.professorName === 'Sample Professor'
      )
    ).toBe(true);
  });

  it('rejects an overlapping booking with the sample reservation that conflicts', async () => {
    const payload: CreateBookingPayload = {
      roomId: toRoomId('room-a1'),
      day: 'Ponedeljak',
      timeRange: '09:00 - 11:00',
      startHour: 9,
      endHour: 11,
      title: 'Sample booking',
      professorName: 'Sample Professor',
    };

    vi.useFakeTimers();
    const pendingReservation = reservationService.createReservation(payload);
    const rejectionExpectation = expect(pendingReservation).rejects.toMatchObject({
      conflictingSlotTitle: 'Veb Programiranje (Predavanja)',
    });
    await vi.advanceTimersByTimeAsync(300);

    await rejectionExpectation;
  });

  it('keeps new bookings in memory and restores the sample schedule on reset', async () => {
    const initialReservations = await reservationService.getAllReservations();
    const payload: CreateBookingPayload = {
      roomId: toRoomId('room-u1'),
      day: 'Sreda',
      timeRange: '08:15 - 10:00',
      startHour: 8,
      endHour: 10,
      title: 'Sample booking',
      professorName: 'Sample Professor',
    };

    vi.useFakeTimers();
    const pendingReservation = reservationService.createReservation(payload);
    await vi.advanceTimersByTimeAsync(300);
    const createdReservation = await pendingReservation;

    expect(await reservationService.getAllReservations()).toContainEqual(
      createdReservation
    );

    reservationService.resetToDefaults();
    expect(await reservationService.getAllReservations()).toHaveLength(
      initialReservations.length
    );
  });
});

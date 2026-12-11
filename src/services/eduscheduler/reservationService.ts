import { AppError } from '@/services/api/apiClient';
import {
  toRoomId,
  toReservationId,
  type Classroom,
  type ReservationSlot,
  type CreateBookingPayload,
  type RoomId,
  type TimetableSlot,
  type DayOfWeek,
} from '@/types/eduscheduler';
import { checkHourOverlap } from './conflictEngine';

export class ConflictError extends AppError {
  public readonly code = 'SLOT_CONFLICT_ERROR';
  public constructor(
    message: string,
    public readonly conflictingSlotTitle: string,
    public readonly conflictingSlotId?: string
  ) {
    super(message);
  }
}

export const TIMETABLE_PERIODS: readonly TimetableSlot[] = [
  { id: 'p1', timeRange: '08:15 - 10:00', startHour: 8, endHour: 10 },
  { id: 'p2', timeRange: '10:15 - 12:00', startHour: 10, endHour: 12 },
  { id: 'p3', timeRange: '12:15 - 14:00', startHour: 12, endHour: 14 },
  { id: 'p4', timeRange: '14:15 - 16:00', startHour: 14, endHour: 16 },
  { id: 'p5', timeRange: '16:15 - 18:00', startHour: 16, endHour: 18 },
  { id: 'p6', timeRange: '18:15 - 20:00', startHour: 18, endHour: 20 },
];

export const WEEK_DAYS: readonly DayOfWeek[] = [
  'Ponedeljak',
  'Utorak',
  'Sreda',
  'Četvrtak',
  'Petak',
];

export const ATVSS_CLASSROOMS: readonly Classroom[] = [
  // I Sprat
  {
    id: toRoomId('room-a1'),
    name: 'Amfiteatar A1',
    code: 'A1',
    floor: 'I Sprat',
    capacity: 150,
    type: 'Amfiteatar',
    status: 'Zauzeta',
  },
  {
    id: toRoomId('room-u1'),
    name: 'Učionica U1',
    code: 'U1',
    floor: 'I Sprat',
    capacity: 40,
    type: 'Učionica',
    status: 'Slobodna',
  },
  {
    id: toRoomId('room-u2'),
    name: 'Učionica U2',
    code: 'U2',
    floor: 'I Sprat',
    capacity: 45,
    type: 'Učionica',
    status: 'Rezervisano',
  },
  {
    id: toRoomId('room-u3'),
    name: 'Učionica U3',
    code: 'U3',
    floor: 'I Sprat',
    capacity: 35,
    type: 'Učionica',
    status: 'Slobodna',
  },
  // II Sprat
  {
    id: toRoomId('room-u4'),
    name: 'Učionica U4',
    code: 'U4',
    floor: 'II Sprat',
    capacity: 40,
    type: 'Učionica',
    status: 'Slobodna',
  },
  {
    id: toRoomId('room-u5'),
    name: 'Učionica U5',
    code: 'U5',
    floor: 'II Sprat',
    capacity: 40,
    type: 'Učionica',
    status: 'Zauzeta',
  },
  {
    id: toRoomId('room-u6'),
    name: 'Učionica U6',
    code: 'U6',
    floor: 'II Sprat',
    capacity: 35,
    type: 'Učionica',
    status: 'Slobodna',
  },
  {
    id: toRoomId('room-u203'),
    name: 'Laboratorija U203',
    code: 'U203',
    floor: 'II Sprat',
    capacity: 30,
    type: 'Laboratorija',
    status: 'Rezervisano',
  },
  // III Sprat
  {
    id: toRoomId('room-u7'),
    name: 'Učionica U7',
    code: 'U7',
    floor: 'III Sprat',
    capacity: 35,
    type: 'Učionica',
    status: 'Slobodna',
  },
  {
    id: toRoomId('room-u8'),
    name: 'Učionica U8',
    code: 'U8',
    floor: 'III Sprat',
    capacity: 40,
    type: 'Učionica',
    status: 'Zauzeta',
  },
  {
    id: toRoomId('room-u9'),
    name: 'Učionica U9',
    code: 'U9',
    floor: 'III Sprat',
    capacity: 40,
    type: 'Učionica',
    status: 'Slobodna',
  },
  {
    id: toRoomId('room-u312'),
    name: 'Laboratorija U312',
    code: 'U312',
    floor: 'III Sprat',
    capacity: 25,
    type: 'Laboratorija',
    status: 'Slobodna',
  },
];

export const INITIAL_ATVSS_RESERVATIONS: readonly ReservationSlot[] = [
  {
    id: toReservationId('res-a1-1'),
    roomId: toRoomId('room-a1'),
    roomName: 'Amfiteatar A1',
    day: 'Ponedeljak',
    timeRange: '08:15 - 10:00',
    startHour: 8,
    endHour: 10,
    title: 'Veb Programiranje (Predavanja)',
    professorName: 'Sample Professor',
    status: 'Zauzeta',
  },
  {
    id: toReservationId('res-a1-2'),
    roomId: toRoomId('room-a1'),
    roomName: 'Amfiteatar A1',
    day: 'Ponedeljak',
    timeRange: '10:15 - 12:00',
    startHour: 10,
    endHour: 12,
    title: 'Baze Podataka & SQL Optimizacija',
    professorName: 'Sample Professor',
    status: 'Zauzeta',
  },
  {
    id: toReservationId('res-a1-3'),
    roomId: toRoomId('room-a1'),
    roomName: 'Amfiteatar A1',
    day: 'Sreda',
    timeRange: '12:15 - 14:00',
    startHour: 12,
    endHour: 14,
    title: 'Distribuirani Sistemi & Cloud',
    professorName: 'Sample Professor',
    status: 'Rezervisano',
  },
  {
    id: toReservationId('res-u1-1'),
    roomId: toRoomId('room-u1'),
    roomName: 'Učionica U1',
    day: 'Utorak',
    timeRange: '10:15 - 12:00',
    startHour: 10,
    endHour: 12,
    title: 'Računarske Mreže (Vežbe)',
    professorName: 'Sample Professor',
    status: 'Zauzeta',
  },
  {
    id: toReservationId('res-u203-1'),
    roomId: toRoomId('room-u203'),
    roomName: 'Laboratorija U203',
    day: 'Četvrtak',
    timeRange: '14:15 - 16:00',
    startHour: 14,
    endHour: 16,
    title: 'Objektno Orijentisano Programiranje',
    professorName: 'Sample Professor',
    status: 'Rezervisano',
  },
  {
    id: toReservationId('res-u312-1'),
    roomId: toRoomId('room-u312'),
    roomName: 'Laboratorija U312',
    day: 'Petak',
    timeRange: '12:15 - 14:00',
    startHour: 12,
    endHour: 14,
    title: 'Operativni Sistemi (Linux Kernel)',
    professorName: 'Sample Professor',
    status: 'Zauzeta',
  },
];

class ReservationService {
  private reservations: ReservationSlot[] = [...INITIAL_ATVSS_RESERVATIONS];

  public async getClassrooms(): Promise<readonly Classroom[]> {
    return Promise.resolve(ATVSS_CLASSROOMS);
  }

  public async getReservationsByRoom(roomId: RoomId): Promise<readonly ReservationSlot[]> {
    return Promise.resolve(this.reservations.filter((r) => r.roomId === roomId));
  }

  public async getAllReservations(): Promise<readonly ReservationSlot[]> {
    return Promise.resolve(this.reservations);
  }

  public async createReservation(payload: CreateBookingPayload): Promise<ReservationSlot> {
    await new Promise((resolve) => setTimeout(resolve, 300));

    if (payload.simulateConflict) {
      throw new ConflictError(
        'Simulirani konflikt: ovaj demo termin nije dostupan.',
        'Sample reservation',
        'conflict-simulated'
      );
    }

    // Check collision for same roomId, same day, and overlapping hours
    const existingForRoomAndDay = this.reservations.filter(
      (r) => r.roomId === payload.roomId && r.day === payload.day
    );

    const collision = existingForRoomAndDay.find((r) =>
      checkHourOverlap(payload.startHour, payload.endHour, r.startHour, r.endHour)
    );

    if (collision) {
      throw new ConflictError(
        `Učionica je već rezervisana za ${payload.day} u terminu ${payload.timeRange}.`,
        collision.title,
        collision.id
      );
    }

    const classroom = ATVSS_CLASSROOMS.find((c) => c.id === payload.roomId);
    const newReservation: ReservationSlot = {
      id: toReservationId(`res-${Date.now()}`),
      roomId: payload.roomId,
      roomName: classroom?.name ?? 'Učionica',
      day: payload.day,
      timeRange: payload.timeRange,
      startHour: payload.startHour,
      endHour: payload.endHour,
      title: payload.title,
      professorName: payload.professorName,
      status: 'Rezervisano',
    };

    this.reservations = [...this.reservations, newReservation];
    return newReservation;
  }

  public resetToDefaults(): void {
    this.reservations = [...INITIAL_ATVSS_RESERVATIONS];
  }
}

export const reservationService = new ReservationService();

import type { Brand } from './system';

export type RoomId = Brand<string, 'RoomId'>;
export type ReservationId = Brand<string, 'ReservationId'>;
export type ProfessorId = Brand<string, 'ProfessorId'>;

export function toRoomId(raw: string): RoomId {
  return raw as RoomId;
}

export function toReservationId(raw: string): ReservationId {
  return raw as ReservationId;
}

export type FloorType = 'I Sprat' | 'II Sprat' | 'III Sprat';
export type DayOfWeek = 'Ponedeljak' | 'Utorak' | 'Sreda' | 'Četvrtak' | 'Petak';
export type ClassroomStatus = 'Slobodna' | 'Zauzeta' | 'Rezervisano';

export interface TimeInterval {
  readonly start: Date;
  readonly end: Date;
}

export interface Classroom {
  readonly id: RoomId;
  readonly name: string;
  readonly code: string; // e.g. A1, U1, U312
  readonly floor: FloorType;
  readonly capacity: number;
  readonly type: 'Amfiteatar' | 'Učionica' | 'Laboratorija';
  readonly status: ClassroomStatus;
}

export interface TimetableSlot {
  readonly id: string;
  readonly timeRange: string; // e.g. "08:15 - 10:00"
  readonly startHour: number;
  readonly endHour: number;
}

export interface ReservationSlot {
  readonly id: ReservationId;
  readonly roomId: RoomId;
  readonly roomName: string;
  readonly day: DayOfWeek;
  readonly timeRange: string;
  readonly startHour: number;
  readonly endHour: number;
  readonly title: string;
  readonly professorName: string;
  readonly status: ClassroomStatus;
  readonly isOptimistic?: boolean;
}

export interface OverlapCheckResult {
  readonly hasOverlap: boolean;
  readonly conflictingSlotId?: ReservationId;
  readonly conflictingTitle?: string;
}

export interface CreateBookingPayload {
  readonly roomId: RoomId;
  readonly day: DayOfWeek;
  readonly timeRange: string;
  readonly startHour: number;
  readonly endHour: number;
  readonly title: string;
  readonly professorName: string;
  readonly simulateConflict?: boolean;
}

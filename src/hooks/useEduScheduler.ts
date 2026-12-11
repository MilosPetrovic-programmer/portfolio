import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  reservationService,
  ConflictError,
  ATVSS_CLASSROOMS,
  TIMETABLE_PERIODS,
  WEEK_DAYS,
} from '@/services/eduscheduler/reservationService';
import {
  toReservationId,
  type Classroom,
  type ReservationSlot,
  type RoomId,
  type FloorType,
  type DayOfWeek,
  type TimetableSlot,
} from '@/types/eduscheduler';

export interface UseEduSchedulerReturn {
  readonly floors: readonly FloorType[];
  readonly activeFloor: FloorType;
  readonly classrooms: readonly Classroom[];
  readonly floorClassrooms: readonly Classroom[];
  readonly selectedRoom: Classroom;
  readonly weekDays: readonly DayOfWeek[];
  readonly selectedDay: DayOfWeek;
  readonly timetablePeriods: readonly TimetableSlot[];
  readonly selectedPeriod: TimetableSlot;
  readonly reservations: readonly ReservationSlot[];
  readonly isPending: boolean;
  readonly conflictError: { message: string; title: string } | null;
  readonly isSimulatingConflict: boolean;
  readonly setActiveFloor: (floor: FloorType) => void;
  readonly setSelectedRoomId: (id: RoomId) => void;
  readonly setSelectedDay: (day: DayOfWeek) => void;
  readonly setSelectedPeriod: (period: TimetableSlot) => void;
  readonly toggleSimulateConflict: () => void;
  readonly dismissConflict: () => void;
  readonly bookSlot: (title: string, professorName: string) => Promise<boolean>;
  readonly resetSchedule: () => void;
}

export function useEduScheduler(): UseEduSchedulerReturn {
  const floors: readonly FloorType[] = ['I Sprat', 'II Sprat', 'III Sprat'];
  const [activeFloor, setActiveFloorState] = useState<FloorType>('I Sprat');
  const classrooms = ATVSS_CLASSROOMS;

  const floorClassrooms = useMemo(() => {
    return classrooms.filter((c) => c.floor === activeFloor);
  }, [classrooms, activeFloor]);

  const initialRoom = useMemo<Classroom>(() => {
    return floorClassrooms[0] ?? classrooms[0] ?? {
      id: 'room-a1' as RoomId,
      name: 'Amfiteatar A1',
      code: 'A1',
      floor: 'I Sprat',
      capacity: 150,
      type: 'Amfiteatar',
      status: 'Zauzeta',
    };
  }, [floorClassrooms, classrooms]);

  const [selectedRoomId, setSelectedRoomIdState] = useState<RoomId>(initialRoom.id);
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>('Ponedeljak');
  const [selectedPeriod, setSelectedPeriod] = useState<TimetableSlot>(
    TIMETABLE_PERIODS[1] ?? { id: 'p2', timeRange: '10:15 - 12:00', startHour: 10, endHour: 12 }
  );
  const [reservations, setReservations] = useState<readonly ReservationSlot[]>([]);
  const [isPending, setIsPending] = useState<boolean>(false);
  const [conflictError, setConflictError] = useState<{ message: string; title: string } | null>(null);
  const [isSimulatingConflict, setIsSimulatingConflict] = useState<boolean>(false);

  const selectedRoom = useMemo(() => {
    return classrooms.find((c) => c.id === selectedRoomId) ?? initialRoom;
  }, [classrooms, selectedRoomId, initialRoom]);

  const loadReservations = useCallback(async (roomId: RoomId): Promise<void> => {
    const data = await reservationService.getReservationsByRoom(roomId);
    setReservations(data);
  }, []);

  useEffect(() => {
    void loadReservations(selectedRoomId);
  }, [selectedRoomId, loadReservations]);

  const setActiveFloor = useCallback((floor: FloorType): void => {
    setActiveFloorState(floor);
    const firstInFloor = classrooms.find((c) => c.floor === floor);
    if (firstInFloor) {
      setSelectedRoomIdState(firstInFloor.id);
    }
    setConflictError(null);
  }, [classrooms]);

  const setSelectedRoomId = useCallback((id: RoomId): void => {
    setSelectedRoomIdState(id);
    setConflictError(null);
  }, []);

  const toggleSimulateConflict = useCallback((): void => {
    setIsSimulatingConflict((prev) => !prev);
  }, []);

  const dismissConflict = useCallback((): void => {
    setConflictError(null);
  }, []);

  const bookSlot = useCallback(
    async (title: string, professorName: string): Promise<boolean> => {
      setConflictError(null);
      setIsPending(true);

      const optimisticId = toReservationId(`temp-${Date.now()}`);
      const optimisticSlot: ReservationSlot = {
        id: optimisticId,
        roomId: selectedRoomId,
        roomName: selectedRoom.name,
        day: selectedDay,
        timeRange: selectedPeriod.timeRange,
        startHour: selectedPeriod.startHour,
        endHour: selectedPeriod.endHour,
        title,
        professorName,
        status: 'Rezervisano',
        isOptimistic: true,
      };

      const previousReservations = reservations;
      setReservations((prev) => [...prev, optimisticSlot]);

      try {
        const created = await reservationService.createReservation({
          roomId: selectedRoomId,
          day: selectedDay,
          timeRange: selectedPeriod.timeRange,
          startHour: selectedPeriod.startHour,
          endHour: selectedPeriod.endHour,
          title,
          professorName,
          simulateConflict: isSimulatingConflict,
        });

        setReservations((prev) =>
          prev.map((slot) => (slot.id === optimisticId ? created : slot))
        );
        setIsPending(false);
        return true;
      } catch (err: unknown) {
        setReservations(previousReservations);
        setIsPending(false);

        if (err instanceof ConflictError) {
          setConflictError({
            message: err.message,
            title: err.conflictingSlotTitle,
          });
        } else {
          setConflictError({
            message: 'Dogodila se greška prilikom rezervacije.',
            title: 'Sistemska Greška',
          });
        }
        return false;
      }
    },
    [
      reservations,
      selectedRoomId,
      selectedRoom.name,
      selectedDay,
      selectedPeriod,
      isSimulatingConflict,
    ]
  );

  const resetSchedule = useCallback((): void => {
    reservationService.resetToDefaults();
    void loadReservations(selectedRoomId);
    setConflictError(null);
  }, [selectedRoomId, loadReservations]);

  return {
    floors,
    activeFloor,
    classrooms,
    floorClassrooms,
    selectedRoom,
    weekDays: WEEK_DAYS,
    selectedDay,
    timetablePeriods: TIMETABLE_PERIODS,
    selectedPeriod,
    reservations,
    isPending,
    conflictError,
    isSimulatingConflict,
    setActiveFloor,
    setSelectedRoomId,
    setSelectedDay,
    setSelectedPeriod,
    toggleSimulateConflict,
    dismissConflict,
    bookSlot,
    resetSchedule,
  };
}

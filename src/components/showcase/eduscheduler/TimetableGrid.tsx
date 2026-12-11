import React, { useEffect, useRef, useState } from 'react';
import { Clock, Plus, User, BookOpen, MoveRight } from 'lucide-react';
import { cn } from '@/utils/cn';
import type {
  ReservationSlot,
  DayOfWeek,
  TimetableSlot,
} from '@/types/eduscheduler';

export interface TimetableGridProps {
  readonly weekDays: readonly DayOfWeek[];
  readonly periods: readonly TimetableSlot[];
  readonly reservations: readonly ReservationSlot[];
  readonly selectedRoomName: string;
  readonly selectedDay: DayOfWeek;
  readonly selectedPeriod: TimetableSlot;
  readonly onSelectSlot: (day: DayOfWeek, period: TimetableSlot) => void;
}

export const TimetableGrid: React.FC<TimetableGridProps> = ({
  weekDays,
  periods,
  reservations,
  selectedRoomName,
  selectedDay,
  selectedPeriod,
  onSelectSlot,
}) => {
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const [requiresHorizontalScroll, setRequiresHorizontalScroll] =
    useState<boolean>(false);

  useEffect(() => {
    const updateHorizontalScrollState = (): void => {
      const container = tableContainerRef.current;
      setRequiresHorizontalScroll(
        container !== null && container.scrollWidth > container.clientWidth + 1
      );
    };

    updateHorizontalScrollState();
    window.addEventListener('resize', updateHorizontalScrollState);

    return () => {
      window.removeEventListener('resize', updateHorizontalScrollState);
    };
  }, []);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col gap-1 pb-1 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span lang="sr-Latn" className="flex items-center gap-1.5 font-medium">
          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
          Nedeljni Raspored Nastave (08:15 - 20:00)
        </span>
        <span lang="sr-Latn" className="text-[11px] font-mono">
          Izabrani termin: <strong className="text-blue-700 dark:text-blue-300">{selectedDay} {selectedPeriod.timeRange}</strong>
        </span>
      </div>

      <p lang="sr-Latn" className="flex items-center gap-1.5 text-xs text-muted-foreground sm:hidden">
        <span className="font-semibold text-blue-700 dark:text-blue-300">{selectedRoomName}</span>
        <span aria-hidden="true">•</span>
        <span>{selectedDay}</span>
        <span aria-hidden="true">•</span>
        <span>{selectedPeriod.timeRange}</span>
      </p>

      {requiresHorizontalScroll ? (
        <p className="flex items-center justify-end gap-1 text-[11px] text-muted-foreground">
          <span>Swipe to view more</span>
          <MoveRight className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
        </p>
      ) : null}

      <div
        ref={tableContainerRef}
        tabIndex={0}
        role="region"
        aria-label="Weekly timetable. Scroll horizontally to view all weekdays."
        className="max-w-full touch-pan-x overflow-x-auto overscroll-x-contain rounded-xl border border-border/80 bg-surface/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <table lang="sr-Latn" className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="border-b border-border/80 bg-surface/90 text-[11px] font-mono text-muted-foreground">
              <th className="sticky left-0 z-30 w-28 border-r border-border/70 bg-surface py-2.5 px-3">
                Vreme
              </th>
              {weekDays.map((day) => (
                <th key={day} className="py-2.5 px-3 font-semibold text-foreground">
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60 text-xs">
            {periods.map((period) => (
              <tr key={period.id} className="hover:bg-surface/60 transition-colors">
                <td className="sticky left-0 z-10 border-r border-border/70 bg-surface py-2.5 px-3 font-mono text-[11px] font-semibold text-muted-foreground whitespace-nowrap">
                  {period.timeRange}
                </td>
                {weekDays.map((day) => {
                  const booking = reservations.find(
                    (r) => r.day === day && r.startHour === period.startHour
                  );

                  const isSelected =
                    selectedDay === day && selectedPeriod.id === period.id;

                  if (booking) {
                    const isReserved = booking.status === 'Rezervisano';
                    return (
                      <td key={day} className="p-1.5 align-top">
                        <div
                          className={cn(
                            'p-2 rounded-lg border text-left flex flex-col justify-between min-h-[64px]',
                            isReserved
                              ? 'border-cyan-500/30 bg-cyan-500/10 text-cyan-800 dark:text-cyan-400'
                              : 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-500'
                          )}
                        >
                          <div className="font-semibold text-[11px] leading-tight line-clamp-2">
                            <BookOpen className="w-2.5 h-2.5 inline mr-1 opacity-70" aria-hidden="true" />
                            {booking.title}
                          </div>
                          <div className="flex items-center gap-1 text-[10px] mt-1">
                            <User className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                            <span lang="en" className="truncate">
                              {booking.professorName}
                            </span>
                          </div>
                        </div>
                      </td>
                    );
                  }

                  return (
                    <td key={day} className="p-1.5 align-top">
                      <button
                        type="button"
                        onClick={() => onSelectSlot(day, period)}
                        aria-label={`Izaberi ${day}, ${period.timeRange}`}
                        aria-pressed={isSelected}
                        className={cn(
                          'w-full min-h-[64px] p-2 rounded-lg border border-dashed text-left flex flex-col justify-center items-center gap-1 transition-all text-xs',
                          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                          isSelected
                            ? 'border-primary bg-primary/15 text-blue-700 dark:text-blue-300 ring-1 ring-primary/40'
                            : 'border-border/60 hover:border-emerald-500/50 hover:bg-emerald-500/5 text-muted-foreground'
                        )}
                      >
                        {isSelected ? (
                          <span className="font-semibold text-[11px] text-blue-700 dark:text-blue-300">
                            ✓ Izabrano
                          </span>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5 text-emerald-500 opacity-80" aria-hidden="true" />
                            <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400 font-medium">
                              Slobodno
                            </span>
                          </>
                        )}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

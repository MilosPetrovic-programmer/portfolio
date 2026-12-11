import React, { useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw, CalendarPlus, Zap, ShieldAlert, School } from 'lucide-react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { useEduScheduler } from '@/hooks/useEduScheduler';
import { RoomSelector } from './RoomSelector';
import { TimetableGrid } from './TimetableGrid';
import { ConflictBanner } from './ConflictBanner';

export const EduSchedulerWidget: React.FC = () => {
  const {
    floors,
    activeFloor,
    floorClassrooms,
    selectedRoom,
    weekDays,
    selectedDay,
    timetablePeriods,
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
  } = useEduScheduler();

  const [subjectTitle, setSubjectTitle] = useState<string>('Distribuirani Sistemi & Cloud');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!successMessage) return;

    const timeoutId = window.setTimeout(() => {
      setSuccessMessage(null);
    }, 4000);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [successMessage]);

  const handleBook = async (): Promise<void> => {
    setSuccessMessage(null);
    const ok = await bookSlot(subjectTitle, 'Sample Professor');
    if (ok) {
      setSuccessMessage(
        `Uspešno rezervisana ${selectedRoom.name} za ${selectedDay} (${selectedPeriod.timeRange})!`
      );
    }
  };

  return (
    <Card variant="surface" className="flex flex-col gap-6 p-6 sm:p-8">
      {/* Portfolio demo header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/60 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <School className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-2">
              <h3 className="font-bold text-foreground text-lg sm:text-xl">
                EduScheduler Portfolio Demo
              </h3>
              <span className="shrink-0 rounded border border-primary/20 bg-primary/10 px-2 py-0.5 text-[11px] font-mono text-primary">
                Sample schedule
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              Interactive portfolio demo only. Reservations are in-memory sample data, not real institutional bookings, and this demo is not connected to the original PHP backend or MariaDB database.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={resetSchedule} className="h-11 gap-1.5 px-3 text-xs">
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span lang="sr-Latn">Resetuj Raspored</span>
          </Button>
        </div>
      </div>

      <RoomSelector
        floors={floors}
        activeFloor={activeFloor}
        classrooms={floorClassrooms}
        selectedRoomId={selectedRoom.id}
        onSelectFloor={setActiveFloor}
        onSelectRoom={setSelectedRoomId}
      />

      {conflictError ? (
        <ConflictBanner
          message={conflictError.message}
          conflictingTitle={conflictError.title}
          onDismiss={dismissConflict}
        />
      ) : null}

      {isPending ? (
        <p role="status" aria-live="polite" className="sr-only">
          Reserving the selected classroom and time slot.
        </p>
      ) : null}

      {successMessage ? (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center gap-2 p-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-500 text-sm"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span lang="sr-Latn">{successMessage}</span>
        </div>
      ) : null}

      <TimetableGrid
        weekDays={weekDays}
        periods={timetablePeriods}
        reservations={reservations}
        selectedRoomName={selectedRoom.code}
        selectedDay={selectedDay}
        selectedPeriod={selectedPeriod}
        onSelectSlot={(day, period) => {
          setSelectedDay(day);
          setSelectedPeriod(period);
        }}
      />

      {/* Booking Form Footer */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 pt-3 border-t border-border/60">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="subject-title" lang="sr-Latn" className="text-xs font-medium text-muted-foreground">
              Predmet / Aktivnost:
            </label>
            <input
              id="subject-title"
              lang="sr-Latn"
              type="text"
              value={subjectTitle}
              onChange={(e) => setSubjectTitle(e.target.value)}
              className="h-11 w-full rounded-lg border border-border bg-background px-3 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:w-64 sm:text-sm"
            />
          </div>

          <button
            type="button"
            onClick={toggleSimulateConflict}
            className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs transition-all ${
              isSimulatingConflict
                ? 'bg-destructive/15 border-destructive/40 text-red-700 dark:text-red-300 font-semibold'
                : 'bg-surface border-border text-muted-foreground hover:bg-surface-hover'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
            <span lang="sr-Latn">Simuliraj demo konflikt</span>
          </button>
        </div>

        <div className="flex items-center gap-3 justify-end">
          <div lang="sr-Latn" className="text-xs text-muted-foreground text-right hidden sm:block font-mono">
            {selectedRoom.code} • {selectedDay} • {selectedPeriod.timeRange}
          </div>
          <Button
            variant="primary"
            size="md"
            isLoading={isPending}
            onClick={handleBook}
            className="h-11 gap-2 text-xs"
          >
            {isPending ? (
              <Zap className="w-4 h-4 animate-spin" aria-hidden="true" />
            ) : (
              <CalendarPlus className="w-4 h-4" aria-hidden="true" />
            )}
            <span lang="sr-Latn">Rezerviši Termin</span>
          </Button>
        </div>
      </div>
    </Card>
  );
};

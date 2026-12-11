import React from 'react';
import { Users, Layers } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { Classroom, RoomId, FloorType, ClassroomStatus } from '@/types/eduscheduler';

export interface RoomSelectorProps {
  readonly floors: readonly FloorType[];
  readonly activeFloor: FloorType;
  readonly classrooms: readonly Classroom[];
  readonly selectedRoomId: RoomId;
  readonly onSelectFloor: (floor: FloorType) => void;
  readonly onSelectRoom: (id: RoomId) => void;
}

const STATUS_CONFIG: Record<ClassroomStatus, { label: string; badgeClass: string }> = {
  Slobodna: {
    label: 'Slobodna',
    badgeClass:
      'bg-emerald-500/15 text-emerald-800 dark:text-emerald-500 border-emerald-500/30',
  },
  Zauzeta: {
    label: 'Zauzeta',
    badgeClass:
      'bg-rose-500/15 text-rose-800 dark:text-rose-400 border-rose-500/30',
  },
  Rezervisano: {
    label: 'Rezervisano',
    badgeClass:
      'bg-cyan-500/15 text-cyan-800 dark:text-cyan-400 border-cyan-500/30',
  },
};

export const RoomSelector: React.FC<RoomSelectorProps> = ({
  floors,
  activeFloor,
  classrooms,
  selectedRoomId,
  onSelectFloor,
  onSelectRoom,
}) => {
  return (
    <div lang="sr-Latn" className="flex flex-col gap-4">
      {/* Floor Selection Tabs */}
      <div className="flex flex-col items-start gap-2 border-b border-border/60 pb-2 sm:flex-row sm:items-center">
        <span className="flex items-center gap-1 text-xs font-mono text-muted-foreground sm:mr-1">
          <Layers className="w-3.5 h-3.5" aria-hidden="true" />
          Nivo:
        </span>
        <div className="grid w-full grid-cols-3 gap-2 sm:w-auto">
          {floors.map((floor) => (
            <button
              key={floor}
              type="button"
              onClick={() => onSelectFloor(floor)}
              aria-pressed={activeFloor === floor}
              className={cn(
                'min-h-11 whitespace-nowrap rounded-lg px-2.5 text-xs font-semibold transition-all sm:px-3.5',
                activeFloor === floor
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-surface hover:bg-surface-hover text-muted-foreground'
              )}
            >
              {floor}
            </button>
          ))}
        </div>
      </div>

      {/* Classroom Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {classrooms.map((room) => {
          const isSelected = room.id === selectedRoomId;
          const statusMeta = STATUS_CONFIG[room.status];

          return (
            <button
              key={room.id}
              type="button"
              onClick={() => onSelectRoom(room.id)}
              className={cn(
                'flex flex-col text-left p-3 rounded-xl border transition-all duration-150',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                isSelected
                  ? 'border-primary bg-primary/10 ring-1 ring-primary/40 shadow-sm'
                  : 'border-border/70 bg-surface/80 hover:bg-surface hover:border-border text-foreground'
              )}
            >
              <div className="flex items-center justify-between w-full">
                <span className="font-bold text-sm tracking-tight">{room.code}</span>
                <span
                  className={cn(
                    'shrink-0 whitespace-nowrap rounded border px-1.5 py-0.5 text-[10px] font-mono font-medium',
                    statusMeta.badgeClass
                  )}
                >
                  {statusMeta.label}
                </span>
              </div>

              <div className="mt-1 min-h-8 break-words text-xs text-muted-foreground line-clamp-2">
                {room.name}
              </div>

              <div className="mt-2 pt-1 border-t border-border/40 flex items-center justify-between text-[11px] text-muted-foreground">
                <span className="font-mono text-[10px]">{room.type}</span>
                <span className="flex items-center gap-1 text-[10px] font-mono">
                  <Users className="w-3 h-3 opacity-70" aria-hidden="true" />
                  {room.capacity}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

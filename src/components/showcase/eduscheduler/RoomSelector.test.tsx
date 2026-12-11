import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ATVSS_CLASSROOMS } from '@/services/eduscheduler/reservationService';
import type { FloorType, RoomId } from '@/types/eduscheduler';
import { RoomSelector } from './RoomSelector';

describe('RoomSelector', () => {
  it('keeps floor and room choices readable and reports selections', () => {
    const handleFloorSelection = vi.fn<(floor: FloorType) => void>();
    const handleRoomSelection = vi.fn<(roomId: RoomId) => void>();
    const classrooms = ATVSS_CLASSROOMS.filter(
      (classroom) => classroom.floor === 'I Sprat'
    ).map((classroom, index) =>
      index === 0
        ? {
            ...classroom,
            name: 'Laboratorija za računarske mreže i distribuirane sisteme',
          }
        : classroom
    );

    const { container } = render(
      <RoomSelector
        floors={['I Sprat', 'II Sprat', 'III Sprat']}
        activeFloor="I Sprat"
        classrooms={classrooms}
        selectedRoomId={classrooms[0]?.id ?? ATVSS_CLASSROOMS[0]!.id}
        onSelectFloor={handleFloorSelection}
        onSelectRoom={handleRoomSelection}
      />
    );

    expect(container.querySelector('.grid-cols-2')).toBeInTheDocument();
    expect(container.firstElementChild).toHaveAttribute('lang', 'sr-Latn');

    const floorButton = screen.getByRole('button', { name: 'II Sprat' });
    expect(floorButton).toHaveClass('min-h-11', 'whitespace-nowrap');
    fireEvent.click(floorButton);
    expect(handleFloorSelection).toHaveBeenCalledWith('II Sprat');

    const roomButton = screen.getByRole('button', { name: /U1 Slobodna/ });
    expect(roomButton).toHaveClass('p-3');
    expect(within(roomButton).getByText('Slobodna')).toHaveClass(
      'shrink-0',
      'text-emerald-800',
      'dark:text-emerald-500'
    );
    const occupiedRoom = screen.getByRole('button', { name: /A1 Zauzeta/ });
    expect(within(occupiedRoom).getByText('Zauzeta')).toHaveClass(
      'text-rose-800',
      'dark:text-rose-400'
    );
    const reservedRoom = screen.getByRole('button', {
      name: /U2 Rezervisano/,
    });
    expect(within(reservedRoom).getByText('Rezervisano')).toHaveClass(
      'text-cyan-800',
      'dark:text-cyan-400'
    );
    fireEvent.click(roomButton);
    expect(handleRoomSelection).toHaveBeenCalledWith(classrooms[1]?.id);

    expect(
      screen.getByText(
        'Laboratorija za računarske mreže i distribuirane sisteme'
      )
    ).toHaveClass('line-clamp-2', 'min-h-8');
  });
});

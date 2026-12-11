import React from 'react';
import { Keyboard, Monitor, Navigation, Target } from 'lucide-react';
import type { TVDemoStatus } from '@/types/smart-tv';

export interface TVDemoStatusPanelProps {
  readonly demoStatus: TVDemoStatus;
}

export const TVDemoStatusPanel: React.FC<TVDemoStatusPanelProps> = ({
  demoStatus,
}) => {
  return (
    <div
      role="group"
      aria-label="Demo status, not device telemetry"
      className="flex flex-col gap-3 p-3 rounded-xl border border-border/70 bg-surface/80 text-xs font-mono"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <strong className="text-foreground">Demo status</strong>
        <span className="text-muted-foreground">
          React UI state only · no device metrics collected
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="flex min-w-0 items-center gap-2">
          <Monitor className="w-4 h-4 shrink-0 text-primary" aria-hidden="true" />
          <span className="min-w-0">
            <span className="block text-muted-foreground">Runtime</span>
            <strong className="text-foreground">React / browser</strong>
          </span>
        </div>
        <div className="flex min-w-0 items-center gap-2">
          <Navigation className="w-4 h-4 shrink-0 text-primary" aria-hidden="true" />
          <span className="min-w-0">
            <span className="block text-muted-foreground">Focus area</span>
            <strong className="text-foreground">{demoStatus.focusedArea}</strong>
          </span>
        </div>
        <div className="flex min-w-0 items-center gap-2">
          <Target className="w-4 h-4 shrink-0 text-amber-500" aria-hidden="true" />
          <span className="min-w-0">
            <span className="block text-muted-foreground">Focused item</span>
            <strong className="break-words text-foreground">
              {demoStatus.focusedItem}
            </strong>
          </span>
        </div>
        <div className="flex min-w-0 items-center gap-2">
          <Keyboard className="w-4 h-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <span className="min-w-0">
            <span className="block text-muted-foreground">Last interaction</span>
            <strong className="break-words text-foreground">
              {demoStatus.lastAction}
            </strong>
          </span>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { Calendar, CheckCircle2, ShieldAlert } from 'lucide-react';
import { Card } from '@/components/common/Card';

export const EduSchedulerPlaceholder: React.FC = () => {
  return (
    <Card variant="surface" className="flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-border/50 pb-3">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" aria-hidden="true" />
          <h3 className="font-semibold text-foreground text-lg">
            EduScheduler Portfolio Demo
          </h3>
        </div>
        <span className="text-xs font-mono px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
          In-memory sample data
        </span>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">
        This interactive portfolio demo illustrates the classroom reservation workflow with sample data
        and a simple time-overlap check. It is separate from the original master's project and does not
        connect to its PHP backend or MariaDB database.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        <div className="flex items-start gap-2 text-xs text-muted-foreground">
          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <span>Reservations shown are sample data, not institutional bookings.</span>
        </div>
        <div className="flex items-start gap-2 text-xs text-muted-foreground">
          <ShieldAlert className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <span>Conflicts can be simulated to demonstrate the interface response.</span>
        </div>
      </div>
    </Card>
  );
};

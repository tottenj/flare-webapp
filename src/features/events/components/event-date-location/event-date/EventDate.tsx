import { EventSchedule } from '@/features/events/utils/formatEventSchedule';

export default function EventDate({ schedule }: { schedule: EventSchedule }) {
  return (
    <div className="flex items-center gap-4">
      <div
        aria-hidden="true"
        className="bg-accent text-accent-foreground flex size-15 shrink-0 flex-col items-center justify-center rounded-xl"
      >
        <span className="text-xs font-bold uppercase">{schedule.monthLabel}</span>
        <span className="font-heading text-2xl leading-none font-bold">{schedule.dayLabel}</span>
      </div>
      <div className="min-w-0">
        <p className="font-semibold">{schedule.dateLabel}</p>
        <p className="text-muted text-sm">{schedule.timeLabel}</p>
      </div>
    </div>
  );
}

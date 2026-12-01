import type { ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface MonthView {
  year: number;
  month: number; // 0-11
}

interface MonthGridProps {
  view: MonthView;
  selectedIso: string;
  todayIso: string;
  disablePrev?: boolean;
  isDayDisabled?: (iso: string) => boolean;
  renderDayIndicator?: (iso: string, isSelected: boolean) => ReactNode;
  onShift: (delta: number) => void;
  onSelectDay: (iso: string) => void;
}

const WEEKDAYS = ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'];
const monthTitle = new Intl.DateTimeFormat('pl-PL', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

const pad = (n: number) => String(n).padStart(2, '0');
const toIso = (year: number, monthIndex: number, day: number) =>
  `${year}-${pad(monthIndex + 1)}-${pad(day)}`;

const navButton =
  'grid size-6 place-items-center rounded-full transition hover:bg-white/15 disabled:opacity-30';

export function MonthGrid({
  view,
  selectedIso,
  todayIso,
  disablePrev = false,
  isDayDisabled,
  renderDayIndicator,
  onShift,
  onSelectDay,
}: MonthGridProps) {
  const firstWeekday = (new Date(Date.UTC(view.year, view.month, 1)).getUTCDay() + 6) % 7;
  const daysInMonth = new Date(Date.UTC(view.year, view.month + 1, 0)).getUTCDate();
  const cells = [
    ...Array<null>(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="mx-auto w-full max-w-64 rounded-card border border-panel-edge bg-white/10 p-2">
      <div className="mb-1 flex items-center justify-between">
        <button
          type="button"
          aria-label="Poprzedni miesiąc"
          className={navButton}
          disabled={disablePrev}
          onClick={() => onShift(-1)} >
          <ChevronLeft size={14} />
        </button>
        <span className="text-xs font-semibold capitalize">
          {monthTitle.format(new Date(Date.UTC(view.year, view.month, 1)))}
        </span>
        <button
          type="button"
          aria-label="Następny miesiąc"
          className={navButton}
          onClick={() => onShift(1)}>
          <ChevronRight size={14} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-0.5 text-center text-xs">
        {WEEKDAYS.map((w) => (
          <span key={w} className="py-0.5 text-[10px] text-white/60">
            {w}
          </span>
        ))}

        {cells.map((day, i) => {
          if (day === null) return <span key={`empty-${i}`} />;
          const iso = toIso(view.year, view.month, day);
          const isSelected = iso === selectedIso;
          const disabled = isDayDisabled?.(iso) ?? false;

          return (
            <button
              key={iso}
              type="button"
              disabled={disabled}
              onClick={() => onSelectDay(iso)}
              className={`relative h-7 rounded-full transition disabled:opacity-25 ${
                isSelected ? 'bg-white font-semibold text-primary' : 'hover:bg-white/20'
              } ${iso === todayIso && !isSelected ? 'ring-1 ring-white/70' : ''}`}>
              {day}
              {renderDayIndicator?.(iso, isSelected)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
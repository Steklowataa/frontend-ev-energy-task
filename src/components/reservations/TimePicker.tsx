interface Props {
  minutes: number[];
  value: number | null;
  onChange: (minutes: number) => void;
}

const pad = (n: number) => String(n).padStart(2, '0');
const label = (m: number) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;

export function TimePicker({ minutes, value, onChange }: Props) {
  if (minutes.length === 0) {
    return <p className="text-sm text-white/80">Brak wolnych godzin w tym dniu.</p>;
  }

  return (
    <div className="grid max-h-40 grid-cols-4 gap-2 overflow-y-auto pr-1">
      {minutes.map((m) => (
        <button
          key={m}
          type="button"
          onClick={() => onChange(m)}
          className={`rounded-button border py-1.5 text-sm transition ${
            m === value ? 'border-white bg-white font-semibold text-primary' : 'border-panel-edge bg-white/5 hover:bg-white/15'
          }`}
        >
          {label(m)}
        </button>
      ))}
    </div>
  );
}
interface Props<T extends string> {
  tabs: { id: T; label: string }[];
  active: T
  onChange: (id: T) => void
}

export function Tabs<T extends string>({ tabs, active, onChange }: Props<T>) {
  return (
    <div className="flex gap-2">
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => onChange(t.id)}
          className={`flex-1 rounded-button border py-2 text-sm transition ${
            t.id === active ? 'border-white bg-white font-semibold text-primary' : 'border-panel-edge bg-white/5 hover:bg-white/15'
          }`}>
          {t.label}
        </button>
      ))}
    </div>
  );
}
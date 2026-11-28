import { GlassPanel } from '../ui/GlassPanel';
import { PanelTitle } from '../ui/PanelTitle';
import { HoursForm } from './HoursForm';

interface Props {
  loading: boolean;
  error: string | null;
  onSearch: (hours: number) => void;
}

export function SearchPanel({ loading, error, onSearch }: Props) {
  return (
    <GlassPanel className="flex w-panel flex-col gap-6 p-8 h-[470px]">
      <PanelTitle accent="ładowarkę">Znajdź i zarezerwuj</PanelTitle>
      <p className="text-white/80">Wpisz długość okna i znajdź najlepszy przedział czasowy do ładowania</p>
      <HoursForm loading={loading} apiError={error} onSubmit={onSearch} />
    </GlassPanel>
  );
}
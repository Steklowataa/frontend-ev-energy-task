import { useEffect, useRef, useState } from 'react';
import { PanelTitle } from '../ui/PanelTitle';
import { HoursForm } from './HoursForm';

interface Props {
  loading: boolean;
  error: string | null;
  onSearch: (hours: number) => void;
}

export function SearchPanel({ loading, error, onSearch }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = panelRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={panelRef}
      className={` pointer-events-auto flex w-full flex-col items-center gap-3 text-center text-white md:w-panel md:items-stretch md:gap-6 md:rounded-panel md:border md:border-panel-edge
        md:bg-solar-panel md:p-8 md:text-left md:shadow-panel
        ${isVisible ? 'animate-fade-up md:animate-slide-in-left' : 'opacity-0'}`}>
      <PanelTitle accent="ładowarkę">Znajdź i zarezerwuj</PanelTitle>

      <p className="text-xs text-white/80 md:text-base">
        Wpisz długość okna i znajdź najlepszy przedział czasowy do ładowania
      </p>

      <HoursForm loading={loading} apiError={error} onSubmit={onSearch} />
    </div>
  );
}
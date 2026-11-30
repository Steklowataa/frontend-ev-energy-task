import type { ReactNode } from 'react';
import { useLondonClock } from '../../hooks/useLondonClock';
import { HeaderNav } from './HeaderNav';

export function Header({ children }: { children?: ReactNode }) {
  const time = useLondonClock();

  return (
    <header
      data-click-away-ignore
      className="fixed inset-x-0 top-0 z-[1200] bg-linear-to-b from-black/40 to-transparent px-3 pt-1 text-white md:px-6 md:pt-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 border-b border-line pb-3 md:gap-6">
        <span className="font-heading text-sm font-extrabold uppercase md:text-lg">EV Charge London</span>
        <span className="hidden text-md md:block font-heading">London time: {time}</span>
        <div className="flex items-center gap-3 md:gap-6">
          <HeaderNav />
          {children}
        </div>
      </div>
    </header>
  );
}
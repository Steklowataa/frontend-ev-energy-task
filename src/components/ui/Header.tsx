import type { ReactNode } from 'react';
import { useLondonClock } from '../../hooks/useLondonClock';
import { HeaderNav } from './HeaderNav';

export function Header({ children }: { children?: ReactNode }) {
  const time = useLondonClock();

  return (
    <header
      data-click-away-ignore
      className="fixed inset-x-0 top-0 z-[1200] bg-linear-to-b from-black/40 to-transparent px-4 pt-1 text-white">
      <div className="mx-auto grid max-w-6xl grid-cols-3 items-center border-b border-line pb-3">
        <span className="justify-self-start font-heading text-lg font-extrabold uppercase">
          EV Charge London
        </span>
        <span className="hidden justify-self-center whitespace-nowrap font-heading text-md sm:block">
          London time: {time}
        </span>
        <div className="flex items-center justify-self-end gap-6">
          <HeaderNav />
          {children}
        </div>
      </div>
    </header>
  );
}
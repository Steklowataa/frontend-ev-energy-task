import type { ReactNode } from 'react';

interface Props {
  children?: ReactNode;
}

export function Header({ children }: Props) {
  return (
    <header data-click-away-ignore className="pointer-events-auto absolute left-1/2 top-1 z-[1200] flex h-14 w-full max-w-5xl -translate-x-1/2 items-center justify-between rounded-2xl bg-[#24235e]/50 backdrop-blur-xs border-2 border-[#24235e]/20 px-6 text-white shadow-lg">
      <span className="font-heading text-lg font-extrabold uppercase">EV Charge London</span>
      {children}
    </header>
  );
}
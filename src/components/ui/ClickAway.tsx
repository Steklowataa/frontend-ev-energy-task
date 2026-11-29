import { useEffect, useRef, type ReactNode } from 'react'

interface Props {
  onClickAway: () => void
  className?: string
  children: ReactNode
}

export function ClickAway({ onClickAway, className, children }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const callback = useRef(onClickAway);

  useEffect(() => {
    callback.current = onClickAway;
  }, [onClickAway]);

  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Element
      if (ref.current?.contains(target)) return
      if (target.closest('.leaflet-container, [data-click-away-ignore]')) return
      callback.current()
    };
    const handleEscape = (e: KeyboardEvent) => e.key === 'Escape' && callback.current()

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleEscape)
    };
  }, [])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
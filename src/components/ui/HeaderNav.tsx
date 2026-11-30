import { useState } from 'react';
import { ENERGY_SECTION_ID, MAP_SECTION_ID } from '../../lib/config';
import { scrollToSection } from '../../lib/scroll';

const ITEMS = [
  { id: ENERGY_SECTION_ID, label: 'Energia' },
  { id: MAP_SECTION_ID, label: 'Ładowarki' },
];

export function HeaderNav() {
  const [activeItem, setActiveItem] = useState(ITEMS[0].id);

  return (
    <nav className="hidden items-center gap-8 text-sm text-white/70 md:flex">
      {ITEMS.map((item) => {
        const isActive = activeItem === item.id;

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setActiveItem(item.id);
              scrollToSection(item.id);
            }}
            className={`
              relative py-2 transition-colors duration-200
              hover:text-white
              ${isActive ? 'font-semibold text-white after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-white' : ''}
            `}>
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}
import { ENERGY_SECTION_ID, MAP_SECTION_ID } from '../../lib/config';
import { scrollToSection } from '../../lib/scroll';

const ITEMS = [
  { id: ENERGY_SECTION_ID, label: 'Energia' },
  { id: MAP_SECTION_ID, label: 'Ładowarki' },
];

export function HeaderNav() {
  return (
    <nav className="hidden items-center gap-8 text-sm md:flex text-white/70 ">
      {ITEMS.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => scrollToSection(item.id)}
          className="transition hover:text-white">
          {item.label}
        </button>
      ))}
    </nav>
  );
}
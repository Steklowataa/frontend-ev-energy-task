import { ArrowDown } from 'lucide-react';
import heroImage from '../../../public/background.jpeg';
import { ENERGY_SECTION_ID } from '../../lib/config';
import { Button } from '../ui/Button';
import { CleanEnergyNote } from './CleanEnergyNote';
import { MixCards } from './MixCards';

export function HeroSection({ onGoToMap }: { onGoToMap: () => void }) {
  return (
    <section
      id={ENERGY_SECTION_ID}
      className="relative flex min-h-screen flex-col items-center justify-center bg-cover bg-center px-6 pb-12 pt-28 text-white"
      style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="absolute inset-0 bg-hero-overlay" />

      <div className="relative flex w-full flex-col items-center gap-8">
        <h1 className="max-w-3xl text-center font-heading text-hero font-extrabold uppercase mb-10">
          Ładuj, kiedy energia jest najczystsza
        </h1>

        <MixCards />
        <CleanEnergyNote />
      </div>
    </section>
  );
}
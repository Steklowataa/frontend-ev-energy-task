import heroImage from '../../../public/background.jpeg';
import { ENERGY_SECTION_ID } from '../../lib/config';
import { CleanEnergyNote } from './CleanEnergyNote';
import { MixCards } from './MixCards';

export function HeroSection({ onGoToMap }: { onGoToMap: () => void }) {
  return (
    <section
      id={ENERGY_SECTION_ID}
      className="relative flex min-h-dvh flex-col items-center justify-center overflow-x-clip bg-cover bg-[position:30%_center] px-8 pb-8 pt-20 text-white md:bg-center md:px-6 md:pb-12 md:pt-28"
      style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="absolute inset-0 bg-hero-overlay" />

      <div className="relative flex w-full flex-col items-center gap-4 md:gap-8">
        <h1 className="mb-2 max-w-3xl text-center font-heading md:text-4xl sm:text-xl md:leading-8 sm:leading-5 font-extrabold uppercase md:mb-10 ">
          Ładuj, kiedy energia jest najczystsza
        </h1>

        <MixCards />
        <CleanEnergyNote />
      </div>
    </section>
  );
}
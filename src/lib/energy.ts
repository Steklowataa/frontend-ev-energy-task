const FUEL_LABELS: Record<string, string> = {
  wind: 'Wiatr',
  solar: 'Słońce',
  hydro: 'Woda',
  nuclear: 'Atom',
  biomass: 'Biomasa',
  gas: 'Gaz',
  coal: 'Węgiel',
  imports: 'Import',
  other: 'Inne',
};


const CLEAN_FUELS = ['biomass', 'nuclear', 'hydro', 'wind', 'solar'];

export const DAY_LABELS = ['Dzisiaj', 'Jutro', 'Pojutrze'];

export const fuelLabel = (fuel: string) => FUEL_LABELS[fuel] ?? fuel;
export const isClean = (fuel: string) => CLEAN_FUELS.includes(fuel);
export const formatPercent = (value: number) => `${value.toFixed(1).replace('.', ',')}%`;
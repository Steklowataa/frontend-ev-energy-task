export function CleanEnergyNote() {
  return (
    <p className="mb-10 max-w-3xl text-center text-sm leading-4 text-white/90">
      <span className="hidden md:inline">
        <strong className="font-semibold">Czysta energia</strong> to prąd z wiatru, słońca, wody, atomu i biomasy, czyli
        źródeł, które nie spalają gazu ani węgla. Im więcej jej w sieci, tym mniej emisji przy ładowaniu auta.
      </span>
      <span className="block text-xs text-white/70 md:mt-3">
        Dane: Carbon Intensity API, średnie dzienne, czas londyński.
      </span>
    </p>
  );
}
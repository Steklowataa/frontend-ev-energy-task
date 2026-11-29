export interface Charger {
  id: number;
  name: string;
  location: string;
  speed: number;
  latitude: number;
  longitude: number;
}

export interface ChargingWindow {
  rank: number;
  from: string;
  to: string;
  cleanEnergyPercent: number;
}

export interface Selection {
  charger: Charger;
  option?: BestOption; 
}

export interface CreateReservationRequest {
  chargerId: number;
  from: string;
  hours: number;
}

export interface Reservation {
  id: number;
  chargerId: number;
  chargerName: string;
  chargerLocation: string;
  chargerLatitude: number;
  chargerLongitude: number;
  chargerSpeed: number;
  from: string;
  to: string;
  cancelled: boolean;
}

export interface BestOption extends ChargingWindow {             
  availableChargers: Charger[]; 
}

export interface OccupiedSlot {
  from: string;
  to: string;
}

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export interface EnergySource {
  fuel: string;
  perc: number;
}

export interface DailyMix {
  date: string; 
  averageMix: EnergySource[];
  cleanEnergyPercent: number;
}
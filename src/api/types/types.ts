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

export interface BestOption extends ChargingWindow {             
  availableChargers: Charger[]; 
}

export interface OccupiedSlot {
  from: string;
  to: string;
}
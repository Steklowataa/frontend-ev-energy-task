export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5121';
export const MAP_CENTER: [number, number] = [51.5074, -0.1278];
export const MAP_ZOOM = 20;
export const TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
export const TILE_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

export const MAP_SECTION = 'map-section';

/** Interwał odświeżania zegara w milisekundach (`useLondonClock`). */
export const LONDON_CLOCK_INTERVAL_MS = 15_000;

/** Opóźnienie kaskadowego wejścia kolejnych kart miksu energetycznego w milisekundach. */
export const MIX_CARD_STAGGER_MS = 100;

/** Opóźnienie wejścia kolejnych markerów ładowarek na mapie w milisekundach. */
export const CHARGER_MARKER_STAGGER_MS = 80;

/** Domyślna długość okna ładowania (w godzinach) w formularzu wyszukiwania. */
export const DEFAULT_SEARCH_HOURS = 2;

export const TIME_ZONE = 'Europe/London';
export const HOURS_RANGE = { min: 1, max: 6 };
export const PANEL_WIDTH_PX = 352;
export const ANCHOR_OFFSET_PX = 44; // odległość panelu od środka pinu
export const ANCHOR_EDGE_PX = 12;   // minimalny odstęp od krawędzi mapy
export const ANCHOR_LIFT_PX = 60;
export const CLUSTER_RADIUS_KM = 5
export const INITIAL_FOCUS_PADDING: [number, number] = [450, 80]; // lewy margines na panel wyszukiwania, górny na nagłówek

export const ENERGY_SECTION_ID = 'energy';
export const MAP_SECTION_ID = 'map';
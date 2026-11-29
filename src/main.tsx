import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'leaflet/dist/leaflet.css';
import './index.css';
import App from './App';
import { ReservationsProvider } from "./hooks/useReservationProvider"

createRoot(document.getElementById('root')!).render(
  <ReservationsProvider>
    <StrictMode>
      <App />
    </StrictMode>,
  </ReservationsProvider>
);
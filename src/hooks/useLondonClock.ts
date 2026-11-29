import { useEffect, useState } from 'react';
import { TIME_ZONE } from '../lib/config';

const formatter = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: TIME_ZONE });

export function useLondonClock() {
  const [time, setTime] = useState(() => formatter.format(new Date()));

  useEffect(() => {
    const id = setInterval(() => setTime(formatter.format(new Date())), 15_000);
    return () => clearInterval(id);
  }, []);

  return time;
}
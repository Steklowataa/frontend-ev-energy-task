import { API_URL } from '../lib/config';
import { getClientId } from '../lib/clientId';
import { ApiError } from './types/types';

const MESSAGES_BY_CODE: Record<string, string> = {
  slot_taken: 'Ten termin jest już zajęty. Wybierz inny.',
  start_in_past: 'Rezerwacja nie może zaczynać się w przeszłości.',
  invalid_hours: 'Czas ładowania musi wynosić od 1 do 6 pełnych godzin.',
  charger_not_found: 'Nie znaleziono ładowarki.',
  reservation_not_found: 'Nie znaleziono rezerwacji.',
  reservation_finished: 'Nie można anulować zakończonej rezerwacji.',
  upstream_unavailable: 'Serwer nie może teraz pobrać danych o energii. Spróbuj za chwilę.',
};

const FALLBACK_MESSAGES: Record<number, string> = {
  400: 'Wprowadzone dane są nieprawidłowe.',
  404: 'Nie znaleziono wybranego elementu. Odśwież stronę.',
  409: 'Ten termin jest już zajęty. Wybierz inny.',
  502: 'Serwer nie może teraz pobrać danych o energii. Spróbuj za chwilę.',
};

const DEFAULT_MESSAGE = 'Coś poszło nie tak. Spróbuj ponownie.';

interface ErrorResponseBody {
  code?: unknown;
  error?: unknown;
  message?: unknown;
}

function resolveErrorMessage(body: unknown, status: number): string {
  if (body && typeof body === 'object') {
    const { code } = body as ErrorResponseBody;
    if (typeof code === 'string' && code in MESSAGES_BY_CODE) {
      return MESSAGES_BY_CODE[code];
    }
  }

  return FALLBACK_MESSAGES[status] ?? DEFAULT_MESSAGE;
}

export async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        'X-Client-Id': getClientId(),
        ...init.headers,
      },
    });
  } catch {
    throw new ApiError('Brak połączenia z serwerem. Sprawdź internet i spróbuj ponownie.', 0);
  }

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new ApiError(resolveErrorMessage(body, res.status), res.status);
  }

  return res.status === 204 ? (undefined as T) : res.json();
}

export const errorMessage = (e: unknown) => (e instanceof Error ? e.message : DEFAULT_MESSAGE);
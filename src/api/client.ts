import { API_URL } from '../lib/config';
import { getClientId } from '../lib/clientId';
import { ApiError} from "./types/types"


const FALLBACK_MESSAGES: Record<number, string> = {
  400: 'Wprowadzone dane są nieprawidłowe.',
  404: 'Nie znaleziono wybranego elementu. Odśwież stronę.',
  409: 'Ten termin jest już zajęty. Wybierz inny.',
  502: 'Serwer nie może teraz pobrać danych o energii. Spróbuj za chwilę.',
};
const DEFAULT_MESSAGE = 'Coś poszło nie tak. Spróbuj ponownie.';

export async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...init,
      headers: { 'Content-Type': 'application/json', 'X-Client-Id': getClientId(), ...init.headers },
    });
  } catch {
    throw new ApiError('Brak połączenia z serwerem. Sprawdź internet i spróbuj ponownie.', 0);
  }

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new ApiError(body?.error ?? FALLBACK_MESSAGES[res.status] ?? DEFAULT_MESSAGE, res.status);
  }
  return res.status === 204 ? (undefined as T) : res.json();
}

export const errorMessage = (e: unknown) => (e instanceof Error ? e.message : DEFAULT_MESSAGE);
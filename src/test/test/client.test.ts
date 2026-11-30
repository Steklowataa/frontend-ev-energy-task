import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { request } from '../../api/client';

const mockFetch = vi.fn();

beforeEach(() => vi.stubGlobal('fetch', mockFetch));
afterEach(() => {
  vi.unstubAllGlobals();
  mockFetch.mockReset();
});

const respond = (status: number, body?: unknown) =>
  new Response(body === undefined ? null : JSON.stringify(body), { status });

describe('request', () => {
  it('zwraca sparsowany JSON', async () => {
    mockFetch.mockResolvedValue(respond(200, [{ id: 1 }]));
    await expect(request('/api/chargers')).resolves.toEqual([{ id: 1 }]);
  });

  it('dla 204 zwraca undefined', async () => {
    mockFetch.mockResolvedValue(respond(204));
    await expect(request('/api/reservations/1', { method: 'DELETE' })).resolves.toBeUndefined();
  });

  it('wysyła nagłówek X-Client-Id', async () => {
    mockFetch.mockResolvedValue(respond(200, {}));
    await request('/api/reservations');

    const headers = mockFetch.mock.calls[0][1].headers;
    expect(headers['X-Client-Id']).toMatch(/^[0-9a-f-]{36}$/i);
  });

  it('używa komunikatu z backendu', async () => {
    mockFetch.mockResolvedValue(respond(409, { error: 'Ta ładowarka jest już zarezerwowana.' }));
    await expect(request('/x')).rejects.toMatchObject({ status: 409, message: 'Ta ładowarka jest już zarezerwowana.' });
  });

  it('bez komunikatu z backendu daje czytelny tekst dla 409', async () => {
    mockFetch.mockResolvedValue(respond(409));
    await expect(request('/x')).rejects.toMatchObject({ message: 'Ten termin jest już zajęty. Wybierz inny.' });
  });

  it('przy braku sieci mówi o braku połączenia', async () => {
    mockFetch.mockRejectedValue(new TypeError('Failed to fetch'));
    await expect(request('/x')).rejects.toMatchObject({ status: 0, message: expect.stringContaining('Brak połączenia') });
  });
});
# EV Charge London: frontend
https://frontend-ev-energy-task.onrender.com/
 
Aplikacja do planowania ładowania samochodu elektrycznego w Londynie. Pokazuje, jak czysta jest energia w sieci przez najbliższe trzy dni, podpowiada najlepsze terminy ładowania i pozwala zarezerwować ładowarkę na mapie.
 
Frontend współpracuje z backendem z repozytorium `backend` (ASP.NET Core).
 
## Stack
 
- React + TypeScript + Vite
- Tailwind CSS v4 (kolory, fonty i rozmiary jako zmienne w `@theme`, w komponentach same nazwy)
- Leaflet + react-leaflet, kafelki CARTO (darmowy klucz)
- lucide-react (ikony)
- Vitest + React Testing Library
## Uruchomienie
 
```
npm install
npm run dev
```
 
W folderze z `package.json` utwórz plik `.env`:
 
```
VITE_API_URL=http://localhost:5121

```
 
## Wymagania z zadania
 
| Wymaganie | Gdzie to jest |
|---|---|
| Miks energetyczny na dziś, jutro i pojutrze z udziałem czystej energii | ekran główny: trzy karty ze słupkami |
| Najlepsze okno ładowania (1-6 godzin) z datą, godziną i udziałem czystej energii | panel wyszukiwania i wyniki na mapie |
| Lista ładowarek z API | piny na mapie |
| Rezerwacja ładowarki na wybrany termin | karta rezerwacji przy kliknięciu na pin ładowarki/poprzez wyszukiwanie najlepszego okna ładowania i kliknięcia na dostępne ładowarki |
| Podgląd rezerwacji z anulowaniem | panel "Moje rezerwacje", zakładka Lista |
| Widok kalendarza z zarezerwowanymi terminami | panel "Moje rezerwacje", zakładka Kalendarz |
| Zrozumiałe komunikaty błędów (np. zajęty termin) | patrz sekcja "Obsługa błędów" |
 
## Co zrobiłam ponad wymagania
 
### Ekran główny
- Tym razem wybrałam słupki pionowe (dla wersji mobilnej poziome) jako reprezentacja danych z miksem energii.
- Animacja słupków: zielona część rośnie do swojego procentu po załadowaniu danych. Podczas ładowania pulsujący skeleton o rozmiarze karty, a gotowe karty pojawiają się kolejno.
- Ikona "i" przy każdej karcie otwiera listę wszystkich źródeł energii dla danego dnia (od największego, z oznaczeniem źródeł czystych). W taki sposóļ uytkownik jest w stanie poszerzyć swoją wiedze o energii a przy tym długa lista obok słupka nie przeszkadza w odbieraniu treści.
- Krótkie wyjaśnienie, co liczy się jako czysta energia, oraz źródło danych.
- Nagłówek na stałe widoczny nad treścią: zegar w czasie londyńskim (i wszystkie rezerwację i terminy są w czasie londynskim), nawigacja z pogrubieniem aktywnej sekcji (wykrywanej podczas przewijania) i przycisk rezerwacji z licznikiem nadchodzących.
### Mapa i wyszukiwanie
- Mapa Leaflet z darmowymi kafelkami. Kadr na starcie ustawia się sam na największe skupisko ładowarek (liczone z danych, z odległości w kilometrach).
- Własne znaczniki ładowarek: kolor z projektu, poświata pod pinem (większe kółko z 40% krycia i silnym rozmyciem), powiększenie po kliknięciu, szary kolor dla ładowarek niedostępnych w wybranym terminie. Na telefonie znaczniki są mniejsze.
- Wyszukiwanie zwraca trzy najlepsze terminy. Po wybraniu terminu na mapie świecą tylko ładowarki wolne w tym czasie, a lista pokazuje je od najszybszej.
- Przycisk otwierający lokalizację ładowarki w Google Maps.
- Animacje wejścia znaczników i panelu wyszukiwania (z wyłączeniem przy ustawieniu systemowym "ogranicz ruch").
### Rezerwacje
- Formularz ręcznej rezerwacji dla dowolnego terminu: własny kalendarz (bez dodatkowej biblioteki, ze wspólną siatką miesiąca MonthGrid), wybór czasu 1-6 godzin i godziny startu co 30 minut. Godziny zajęte lub z przeszłości w ogóle się nie wyświetlają, a pod listą widać pełny termin.
- Anulowanie w dwóch krokach ("Anuluj rezerwację", potem "Na pewno?"), żeby nie anulować przypadkiem.
- Lista rezerwacji: dwie najbliższe na wierzchu, a pozostałe nadchodzące i historia po rozwinięciu. Statusy: nadchodząca, trwa, zakończona, anulowana.
- Kalendarz z kropkami przy dniach z rezerwacjami. Rezerwacja przez północ pojawia się w obu dniach, a po kliknięciu dnia widać jego rezerwacje.
- Stan rezerwacji jest w jednym kontekście, więc lista, kalendarz i licznik w nagłówku zawsze pokazują to samo i odświeżają się po utworzeniu lub anulowaniu.
- Bez kont użytkowników: anonimowy identyfikator klienta (GUID w `localStorage`, nagłówek `X-Client-Id`).
### Użyteczność
- Naraz otwarty jest tylko jeden panel. Panele zamykają się klikiem poza nimi, w tło mapy i klawiszem Escape (jeden wspólny komponent `ClickAway`).
- Wszystkie godziny są w czasie londyńskim, także gdy użytkownik jest w innej strefie (z uwzględnieniem czasu letniego).
- Podpowiedzi i komunikaty po polsku.
### Wersja mobilna
Układ zaprojektowany osobno dla telefonów (Tailwind mobile-first, desktop pod `md:`):
- mapa w kwadratowym kontenerze pod panelem wyszukiwania, całość mieści się na jednym ekranie,
- bez szklanych paneli, wyśrodkowane teksty i mniejsze czcionki, przyciski i pola,
- karty miksu w jednej kolumnie z poziomym słupkiem,
- po wyszukaniu na telefonie widać tylko terminy, a ładowarkę wybiera się pinem na mapie,
- mała karta ładowarki na mapie, a przycisk "Zarezerwuj" bez wybranego terminu otwiera formularz jako okno modalne z zablokowanym przewijaniem strony,
- wysokości liczone w `dvh`, żeby pasek adresu przeglądarki nie psuł układu.
### Wygląd i kod
Link do Figmy: https://www.figma.com/design/UztqdIuZ00QQs7Zj6klWEq/Untitled?node-id=0-1&t=z1GCJfQ7W2HQbqwH-1
- Tło paneli jest moją inspiracją panelami słonecznymi 🥰🥰🥰 zrobione w czystym CSS (siatka, fioletowe poświaty i rozmycie), jako jedno utility Tailwinda, bez grafik.
- Zmienne projektu w jednym miejscu (kolory, fonty Orbitron i Inter, promienie, cienie, animacje).
- Małe komponenty wielokrotnego użytku (`GlassPanel`, `Button`, `Tabs`, `ClickAway`, `FormField` i inne), logika w hookach i w `lib/`, wywołania API w `api/`.
### Testy
Vitest i React Testing Library, w `src/test`:
- logika: konwersja czasu londyńskiego (zima i lato), wolne godziny z uwzględnieniem zajętych terminów, statusy i dni pokryte przez rezerwację (także przez północ), wyszukiwanie skupiska ładowarek, etykiety źródeł energii,
- klient API: mapowanie kodów błędów z backendu na polskie komunikaty, brak sieci, nagłówek `X-Client-Id`,
- komponenty: walidacja formularza godzin, anulowanie rezerwacji z potwierdzeniem i błędem, karta miksu energetycznego.
## Obsługa błędów
Backend zwraca kody błędów po angielsku (np. slot_taken, start_in_past, invalid_hours, charger_not_found, reservation_not_found, reservation_finished, upstream_unavailable), które src/api/client.ts mapuje na polskie komunikaty (MESSAGES_BY_CODE), z fallbackiem na kody statusu HTTP.
 
| Sytuacja | Komunikat |
|---|---|
| Termin zajęty (409) | "Ktoś właśnie zajął ten termin. Wybierz inną godzinę lub ładowarkę." |
| Zła długość lub start w przeszłości (400) | komunikat z backendu |
| Brak połączenia z serwerem | "Brak połączenia z serwerem. Sprawdź internet i spróbuj ponownie." |
| Problem z danymi o energii (502) | "Serwer nie może teraz pobrać danych o energii. Spróbuj za chwilę." |
| Nie udało się anulować | komunikat bezpośrednio pod daną rezerwacją |
| Nie udało się wczytać danych | komunikat z przyciskiem "Spróbuj ponownie" |
 
## Struktura
 
```
src/
├── api/          klient HTTP i wywołania endpointów, typy w api/types
├── components/   home, map, reservations, result, search, ui
├── hooks/        dane (ładowarki, miks, rezerwacje), zegar, media query, blokada przewijania
├── lib/          czas londyński, wolne godziny, statusy rezerwacji, skupisko ładowarek, config
└── test/         testy
```
 
## Świadome uproszczenia
 
- Brak kont użytkowników: po wyczyszczeniu przeglądarki lub zmianie urządzenia rezerwacje nie są widoczne (dane zostają w bazie). Docelowo identyfikator zastąpiłoby uwierzytelnianie.
- Rezerwacja trwa od 1 do 6 pełnych godzin, a start może być co 30 minut.
- Aplikacja zakłada lokalizację w Londynie, więc "dziś", "jutro" i godziny są liczone w strefie Europe/London.
- Mapa i animacje nie są objęte testami automatycznymi (sprawdzane ręcznie w przeglądarce i w trybie telefonu).

 

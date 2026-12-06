# Lista zadań: Laboratorium GitHub

Prosta aplikacja webowa do zarządzania listą zadań. Projekt powstał w ramach laboratorium „Zarządzanie cyfrowym miejscem pracy”: tworzymy go z użyciem GitHub Issues, osobnych gałęzi, pull requestów i GitHub Actions.

## Funkcje
- dodawanie zadań (z walidacją: tytuł niepusty, maks. 100 znaków)
- oznaczanie zadań jako zrobione (kliknięcie w tytuł)
- usuwanie zadań
- licznik zadań zrobionych / wszystkich

## Technologie
- **Front-end:** HTML, CSS, JavaScript (`public/`)
- **Back-end:** Node.js, moduł `http`, bez zewnętrznych bibliotek (`backend/`)
- **Testy:** wbudowany runner `node --test` (`tests/`)
- **CI:** GitHub Actions (`.github/workflows/ci.yml`)

## Uruchomienie
```bash
npm start      # aplikacja: http://localhost:3000
npm test       # testy automatyczne
npm run lint   # sprawdzenie składni
```
Wymagany Node.js 18 lub nowszy.

## Architektura
```
public/ (HTML/CSS/JS)  --fetch-->  backend/server.js (REST API)  -->  backend/tasks.js (logika, TaskStore)
```

| Metoda | Adres | Opis |
|---|---|---|
| GET | `/api/tasks` | lista zadań |
| POST | `/api/tasks` | dodanie zadania `{ "title": "..." }` |
| PATCH | `/api/tasks/:id` | zmiana statusu (zrobione / niezrobione) |
| DELETE | `/api/tasks/:id` | usunięcie zadania |
| GET | `/api/stats` | statystyki |

## Role w zespole
| Rola | Osoba | Zadania |
|---|---|---|
| Leader projektu | _uzupełnić_ | repozytorium, Issues, przegląd i scalanie PR |
| Front-end / UI | _uzupełnić_ | projekt i implementacja interfejsu, stylizacja |
| Back-end | _uzupełnić_ | architektura, logika, API, integracja z front-endem |
| Tester / DevOps | _uzupełnić_ | przypadki testowe, testy automatyczne, CI |

## Sposób pracy
1. Każde zadanie ma swoje **Issue** z etykietą roli.
2. Pracujemy na osobnych gałęziach (`feature/...`, `test/...`, `ci/...`, `docs/...`).
3. Zmiany trafiają do `main` tylko przez **pull request**, z `Closes #nr` w opisie.
4. Przed scaleniem: przegląd kodu i zielony wynik CI.

Sprawozdanie z przebiegu pracy: [docs/SPRAWOZDANIE.md](docs/SPRAWOZDANIE.md)

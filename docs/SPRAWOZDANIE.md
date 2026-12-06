# Sprawozdanie z przebiegu pracy

## 1. Cel projektu
Celem było zbudowanie prostego, działającego prototypu aplikacji (lista zadań) i przećwiczenie pracy zespołowej na GitHubie: repozytorium, Issues, gałęzie, pull requesty, przegląd kodu i Continuous Integration.

## 2. Planowanie i podział zadań
Leader założył repozytorium i rozpisał pracę na GitHub Issues. Każde Issue ma w tytule rolę ([Back-end], [Front-end], [Tester], [DevOps], [Leader]), etykietę (`enhancement` / `documentation`) i listę zadań do odhaczenia.

| Issue | Rola | Gałąź | Pull request |
|---|---|---|---|
| #1 Logika zadań i REST API | Back-end | `feature/backend` | #6 |
| #2 Interfejs użytkownika i stylizacja | Front-end / UI | `feature/frontend` | #7 |
| #3 Przypadki testowe i testy automatyczne | Tester | `test/testy-i-ci` | #8 |
| #4 Continuous Integration w GitHub Actions | DevOps | `test/testy-i-ci` | #8 |
| #5 Dokumentacja i sprawozdanie | Leader | `docs/sprawozdanie` | #9 |

## 3. Implementacja
- **Back-end:** klasa `TaskStore` (dodawanie, przełączanie statusu, usuwanie, statystyki, walidacja) oraz serwer HTTP z REST API w czystym Node.js, bez zewnętrznych zależności.
- **Front-end:** jedna strona (HTML/CSS/JS). Projekt wizualny według zasad UX/UI: jeden główny kolor akcji, czytelny kontrast, wyraźny komunikat błędu, przekreślenie zadań zrobionych, licznik postępu. Wspólne kolory zebrane w zmiennych CSS, żeby wygląd elementów był spójny.
- **Integracja:** front-end komunikuje się z back-endem przez `fetch` pod `/api/tasks`; serwer udostępnia też pliki front-endu.

## 4. Testowanie i jakość kodu
| Nr | Przypadek testowy | Oczekiwany wynik |
|---|---|---|
| TC1 | Dodanie zadania z białymi znakami | zadanie zapisane, tytuł przycięty |
| TC2 | Dodanie pustego zadania | błąd „Tytuł zadania nie może być pusty” |
| TC3 | Tytuł dłuższy niż 100 znaków | błąd walidacji |
| TC4 | Oznaczenie zadania jako zrobione | `done = true`, statystyki się zgadzają |
| TC5 | Usunięcie istniejącego / nieistniejącego zadania | `true` / `false` |
| TC6 | API: POST + GET, POST bez tytułu | 201, zadanie na liście, 400 |

Wszystkie testy przechodzą (`npm test`: 6/6). GitHub Actions uruchamia lint i testy przy każdym pushu i pull requeście do `main`.

## 5. Integracja zmian (pull requesty)
Każda funkcjonalność powstawała na osobnej gałęzi i trafiała do `main` przez pull request. PR zawierał opis zmian i `Closes #nr`, więc scalenie automatycznie zamykało powiązane Issue. Leader przeglądał kod przed scaleniem.

## 6. Wnioski
- Issues z etykietami dały czytelny obraz postępu i jasny podział odpowiedzialności.
- Osobne gałęzie pozwoliły pracować równolegle bez nadpisywania cudzych zmian.
- Pull requesty i przegląd kodu wymusiły opisywanie zmian i wyłapywanie błędów przed scaleniem.
- CI daje szybką informację zwrotną: błąd w testach widać od razu w PR.
- Do poprawy przy kolejnym projekcie: trwałe przechowywanie danych (plik lub baza) i tablica GitHub Projects do planowania sprintów.

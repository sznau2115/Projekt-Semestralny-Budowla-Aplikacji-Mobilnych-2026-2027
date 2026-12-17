# CollectionTracker (MOB-049)

Aplikacja mobilna do ewidencji kolekcjonowanych przedmiotów. Użytkownik tworzy kolekcje (np. monety, znaczki) i dodaje do nich przedmioty z wartością i datą nabycia. Aplikacja pilnuje poprawności danych i liczy wartość każdej kolekcji. Wszystkie dane są lokalne, bez backendu i logowania.

Autor: _(uzupełnij)_

## Technologie

- Expo SDK 58, React Native 0.88, React 19, TypeScript (tryb `strict`)
- Expo Router (nawigacja oparta na plikach w `src/app/`)
- `expo-sqlite` (trwały zapis lokalny), `expo-crypto` (identyfikatory UUID)
- Jest + `jest-expo` (testy jednostkowe)

## Uruchomienie

```bash
npm install
npx expo start
```

Aplikację otwórz w Expo Go na telefonie (kod QR z terminala). Wersja webowa nie jest wspierana, bo `expo-sqlite` wymaga na przeglądarce dodatkowej konfiguracji.

Pozostałe polecenia:

```bash
npm test            # testy jednostkowe
npx tsc --noEmit    # sprawdzenie typów
npx expo lint       # lint
```

## Model danych

- **Kolekcja**: `id` (UUID), `nazwa`, `opis?`
- **Przedmiot**: `id` (UUID), `parentId` (UUID kolekcji), `nazwa`, `wartość`, `dataNabycia`

Relacja: Kolekcja (1) → (N) Przedmiot. Przedmiot musi wskazywać istniejącą kolekcję.

## Zrealizowane wymagania

| Wymaganie | Realizacja |
|---|---|
| FR-01, FR-02 | Dodawanie, edycja i usuwanie przedmiotów; tworzenie, przeglądanie i edycja kolekcji |
| FR-03 | Przedmiot należy do kolekcji, można ją zmienić w edycji |
| FR-04 | Listy kolekcji i przedmiotów oraz widoki szczegółów |
| FR-05 | Wyszukiwanie po nazwie (bez rozróżniania wielkości liter) |
| FR-06 | Filtr po kolekcji i po zakresie dat nabycia |
| FR-07 | Sortowanie po nazwie, dacie lub wartości, z wyborem kierunku |
| FR-08 | Walidacja pól obowiązkowych, zakresów i reguł biznesowych |
| FR-09 | Komunikaty błędów, pusta lista, potwierdzenie usunięcia |
| FR-10 | Wartość kolekcji jako suma wartości przedmiotów |
| FR-11 | Dane zapisane w SQLite przetrwają restart aplikacji |
| BR-01 | Wartość nie może być ujemna |
| BR-02 | Wartość kolekcji = suma wartości przedmiotów |
| BR-03 | Puste nazwy są niedozwolone, wartości i daty muszą być poprawne |
| BR-04 | Usunięcie kolekcji z przedmiotami jest blokowane z czytelnym komunikatem |

## Najważniejsze decyzje projektowe

- **Kwoty jako liczby całkowite w groszach** (`valueMinor`), a nie liczby zmiennoprzecinkowe. Dzięki temu suma jest dokładna (np. `0,10 + 0,20 = 0,30`). Tekst z formularza (`"12,50"`) jest parsowany bez mnożenia ułamków, a wyświetlany z powrotem w złotych.
- **Daty jako tekst `RRRR-MM-DD`**, bez godziny i strefy czasowej. Data nabycia to dzień kalendarzowy, więc nie zależy od strefy. Format sortuje się i porównuje alfabetycznie. "Dzisiejsza" data pochodzi ze składników lokalnych, a nie z `toISOString()` (które daje UTC).
- **Logika w czystych funkcjach** (`src/domain/`), bez zależności od UI i bazy: parsowanie i formatowanie kwot, walidacja, sumowanie, filtrowanie i sortowanie. Dzięki temu da się ją testować w Jest, a ekrany zostają cienkie.
- **Spójność relacji w dwóch warstwach.** Aplikacja sprawdza liczbę przedmiotów przed usunięciem kolekcji i pokazuje komunikat. Baza dodatkowo wymusza klucz obcy z `ON DELETE RESTRICT` (`PRAGMA foreign_keys = ON` przy każdym połączeniu) oraz `CHECK (value_minor >= 0)`.
- **Zapytania z parametrami** (`?`), bez sklejania tekstu użytkownika z SQL.
- **Migracje bazy** przez `PRAGMA user_version`.

## Struktura projektu

```
src/
  app/                    ekrany (Expo Router)
    index.tsx             lista kolekcji
    collections/          nowa kolekcja, szczegóły, edycja
    items/                lista wszystkich przedmiotów, nowy, edycja, szczegóły
  components/             wspólne komponenty (Themed, CollectionPicker)
  db/                     schemat, migracje, repozytoria
  domain/                 logika domenowa i jej testy
  theme.ts                paleta kolorów (motyw ciemny)
  types.ts                typy Collection i Item
```

## Testy

Testy jednostkowe obejmują logikę domenową. Reguły biznesowe mają testy pozytywne i negatywne:

- **BR-01**: kwota ujemna jest odrzucona, zero i kwoty dodatnie są przyjęte
- **BR-02**: suma jest dokładna, pusta kolekcja daje 0
- **BR-03**: pusta nazwa i niepoprawna data są odrzucane
- filtrowanie, wyszukiwanie i sortowanie (w tym przypadki puste)

Warstwa bazy i ekrany były sprawdzane ręcznie na telefonie według kryteriów akceptacji (CRUD, walidacja, suma, blokada usunięcia, trwałość po restarcie).

## Ograniczenia i dalszy rozwój

- Brak zdjęć i innych rozszerzeń, bo są poza zakresem podstawowym. W bazie istnieje nieużywana kolumna `photo_uri` przygotowana pod takie rozszerzenie.
- Repozytoria SQLite nie mają testów automatycznych, bo `expo-sqlite` wymaga środowiska natywnego.
- Motyw jest jeden (ciemny), bez przełączania.
- Dane demonstracyjne (jeśli są używane) są fikcyjne.
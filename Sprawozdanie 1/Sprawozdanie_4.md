# Laboratorium 4 – Sprawozdanie teoretyczne

**Imię i nazwisko:**  
**Grupa:**  
**Data:** 17.12.2026

Projekt: CollectionTracker (MOB-049), Expo / React Native / TypeScript, lokalna baza SQLite.

## T1. Strategie testowania

### 1. Test jednostkowy, integracyjny i testy interfejsu

Trzy poziomy różnią się zakresem tego, co jest sprawdzane naraz, kosztem i szybkością. Test jednostkowy sprawdza jedną funkcję w izolacji: jest szybki, tani i precyzyjnie wskazuje błąd. Test integracyjny sprawdza współpracę kilku części (np. kodu z bazą danych), więc wolniej się wykonuje i trudniej go przygotować. Test interfejsu sprawdza aplikację tak, jak widzi ją użytkownik (ekran, pola, przyciski): jest najwolniejszy, najbardziej kruchy i najdroższy w utrzymaniu. Dlatego według modelu piramidy testów powinno być wiele testów jednostkowych, mniej integracyjnych i niewiele testów interfejsu [1][2].

Przykłady z projektu:

1. **Jednostkowy: `validateItemInput` i `parseMoneyToMinor`** (pliki `validation.ts`, `money.ts`). To czyste funkcje, bez bazy i bez Reacta. Test podaje tekst z formularza (`"12,50"`, `"-5"`) i sprawdza zwrócony obiekt. Są to rzeczywiste testy w Jest.
2. **Integracyjny: `deleteCollection` razem z `itemRepository` i bazą SQLite.** Sprawdza, czy kod aplikacji i ograniczenia bazy (klucz obcy z `ON DELETE RESTRICT`, `PRAGMA foreign_keys = ON`) razem blokują usunięcie kolekcji z przedmiotami. W projekcie sprawdzałem to ręcznie na telefonie. Zautomatyzować to można w Jest na bazie SQLite w pamięci.
3. **Interfejsu: formularz nowego przedmiotu.** Wpisanie `-5` w polu "Wartość" i dotknięcie "Zapisz" ma pokazać komunikat o ujemnej wartości i nie dodać przedmiotu. Wykonywałem to ręcznie. Automatyzacja wymagałaby np. React Native Testing Library (test komponentu) albo narzędzia E2E (np. Maestro, Detox).

### 2. Dwie reguły biznesowe: przypadki testowe

Wybrane reguły: **BR-01** (wartość nie może być ujemna) i **BR-04** (kolekcji z przedmiotami nie można usunąć, a przedmiot musi wskazywać istniejącą kolekcję).

| Reguła / funkcja | Poziom testu | Dane wejściowe i warunki | Oczekiwany wynik | Uzasadnienie |
| ---------------- | ------------ | ------------------------ | ---------------- | ------------ |
| BR-01, `validateItemInput` (pozytywny) | jednostkowy | nazwa `Moneta`, wartość `12,50`, data `2026-10-18`, kolekcja `c1` | `ok: true`, `valueMinor = 1250` | Typowy poprawny przypadek; sprawdza też zamianę kwoty na grosze |
| BR-01, `validateItemInput` (negatywny) | jednostkowy | wartość `-5`, reszta poprawna | `ok: false`, błąd w polu `value`, brak zapisu | Reguła ma zablokować zapis i pokazać przyczynę (kryterium akceptacji) |
| BR-01, `validateItemInput` (brzegowy) | jednostkowy | wartość `0`; dodatkowo `0,01` i `-0,01` | `0` i `0,01` przyjęte (`valueMinor` 0 i 1); `-0,01` odrzucone | Granica reguły "nie ujemna": zero jest dozwolone, najmniejsza ujemna już nie |
| BR-04, `deleteCollection` (pozytywny) | integracyjny | kolekcja bez przedmiotów | kolekcja usunięta | Potwierdza, że blokada nie działa tam, gdzie nie powinna |
| BR-04, `deleteCollection` (negatywny) | integracyjny | kolekcja z jednym przedmiotem | błąd `CollectionHasItemsError` z liczbą przedmiotów; kolekcja i przedmiot nadal w bazie | Rdzeń reguły: usunięcie z zależnościami blokowane z czytelnym komunikatem |
| BR-04 (brzegowy) | integracyjny | (a) kolekcja z jednym przedmiotem: usuń przedmiot, potem kolekcję; (b) zapis przedmiotu z nieistniejącym `parentId` | (a) usunięcie kolekcji się udaje (liczba przedmiotów 1 → 0); (b) zapis odrzucony przez klucz obcy | (a) granica między "ma zależności" a "nie ma"; (b) druga połowa reguły, zależna od włączonego `PRAGMA foreign_keys` |

Stan w projekcie: reguła BR-01 ma testy jednostkowe w Jest (sprawdź w `validation.test.ts`, czy są tam przypadki `0` i `-0,01`, a jeśli nie, dopisz je). Przypadki BR-04 sprawdzałem ręcznie na telefonie, a ich automatyzacja jest propozycją.

### 3. Zachowanie najtrudniejsze do automatycznego przetestowania

Najtrudniejszy jest **układ ekranów względem natywnych elementów systemu**: nagłówek nawigacji, pasek stanu i klawiatura. W projekcie wystąpiły realne błędy tego rodzaju: pierwsze pole formularza chowało się pod nagłówkiem, a wiersz listy był niedostępny. Test jednostkowy takich błędów nie wykryje, bo kod i logika były poprawne, a problem wynikał z zachowania systemu iOS (marginesy, klawiatura, rozmiar ekranu, wersja systemu). Wykrycie wymaga uruchomienia na prawdziwym urządzeniu albo testów zrzutów ekranu, które są kruche i kosztowne. Podobnie trudne jest sprawdzanie trwałości danych po zamknięciu aplikacji na prawdziwym telefonie, bo zależy od natywnej warstwy SQLite.

**Odpowiedź i źródła:** [1], [2]. Podział na poziomy testów oraz zasada "im wyżej w piramidzie, tym mniej testów" wg opracowania o piramidzie testów.

## T2. Automatyzacja jakości i CI/CD

### 1. Porównanie CI, Continuous Delivery i Continuous Deployment

- **Continuous Integration (CI):** programiści często scalają zmiany do głównej gałęzi, a każda zmiana jest automatycznie budowana i testowana [3].
- **Continuous Delivery:** rozszerzenie CI. Każda zmiana, która przeszła testy, jest automatycznie przygotowana do wydania, ale decyzję o wdrożeniu na produkcję podejmuje człowiek [3].
- **Continuous Deployment:** idzie krok dalej. Każda zmiana, która przejdzie wszystkie etapy pipeline'u, trafia do użytkowników automatycznie, bez ręcznej zgody [3].

**Dla projektu semestralnego uzasadnione jest CI.** Projekt ma jednego autora, nie ma środowiska produkcyjnego ani użytkowników, a publikacja aplikacji mobilnej wymaga kont deweloperskich i weryfikacji w sklepach. Continuous Deployment byłby nieadekwatny i ryzykowny. Continuous Delivery miałoby sens dopiero przy przygotowywaniu kolejnych wersji aplikacji do oddania (np. automatyczny build po zielonym CI, uruchamiany ręcznie), ale nie jest tu potrzebne.

### 2. Pipeline od Pull Requesta do informacji zwrotnej

```mermaid
flowchart TD
    A[Pull Request do main] --> B[Pobranie kodu]
    B --> C[Instalacja Node.js + cache npm]
    C --> D["npm ci"]
    D --> E["Lint: npx expo lint"]
    E --> F["Typy: npx tsc --noEmit"]
    F --> G["Testy: npm test -- --ci"]
    G --> H{Wszystkie etapy zielone?}
    H -- tak --> I[Status check zielony, scalanie dozwolone]
    H -- nie --> J[Status check czerwony, scalanie zablokowane, log w PR]
```

Przykładowa konfiguracja w GitHub Actions działa na zdarzeniu `pull_request`, na runnerze `ubuntu-latest`, i wykonuje te same polecenia co lokalnie [4].

| Etap | Polecenie | Warunek niepowodzenia |
| ---- | --------- | --------------------- |
| Instalacja | `npm ci` | `package-lock.json` niezgodny z `package.json` albo brak pakietu |
| Lint | `npx expo lint` | Jakikolwiek błąd lintu (ostrzeżenia opcjonalnie też, jeśli zespół tak ustali) |
| Typy | `npx tsc --noEmit` | Jakikolwiek błąd kompilatora |
| Testy | `npm test -- --ci` | Nieprzechodzący test, a także zestaw bez żadnego testu |
| Raport | status check w PR | Czerwony status blokuje scalenie, gdy w ustawieniach repozytorium włączona jest ochrona gałęzi |

### 3. Dwa problemy z testami w CI, których nie widać lokalnie

1. **Wielkość liter w nazwach plików i spójność zależności (Windows a Linux).** Lokalnie pracuję na Windows, gdzie system plików nie rozróżnia wielkości liter, a runner CI działa na Linuksie, który rozróżnia. Import `./Money` zadziała lokalnie, a w CI zakończy się błędem `Cannot find module`. W projekcie błędy związane z nazwami plików już się zdarzyły. Podobnie `npm install` lokalnie może po cichu zmienić `package-lock.json`, a `npm ci` w CI zatrzyma się z błędem. *Diagnoza:* przeczytać dokładną ścieżkę z błędu w logu CI, porównać ją z `git ls-files` (co faktycznie jest w repozytorium) i powtórzyć uruchomienie w środowisku Linux (WSL, kontener).
2. **Strefa czasowa i ustawienia regionalne.** Lokalnie strefa to Europe/Warsaw, na runnerze zwykle UTC. Kod zależny od "dzisiejszej daty" albo od sortowania `localeCompare("pl")` może dać inny wynik. W projekcie `todayIso` przyjmuje datę jako parametr, a testy podają ją jawnie, co ten problem ogranicza, ale sortowanie po polsku zależy od danych językowych środowiska Node. *Diagnoza:* uruchomić testy lokalnie z wymuszoną strefą (`TZ=UTC`), wypisać w logu wersję Node i strefę czasową, porównać z wynikiem w CI i usunąć zależność od środowiska (stałe daty w testach, jawne ustawienia językowe).

**Analiza i źródła:** [3], [4]. Opis różnic między CI, Continuous Delivery i Deployment oraz przykładowy workflow budujący i testujący projekt Node.js.

## T3. Bezpieczeństwo i prywatność

### 1. Dane przetwarzane przez aplikację

| Dane / zasób | Cel przetwarzania | Zagrożenie | Ograniczenie ryzyka |
| ------------ | ----------------- | ---------- | ------------------- |
| Nazwy i opisy kolekcji oraz przedmiotów | Ewidencja kolekcji (niezbędne) | Ujawnienie zawartości kolekcji osobie trzeciej, np. po zgubieniu telefonu | Blokada ekranu urządzenia, brak wysyłania danych do sieci, brak zapisywania treści w logach |
| Wartości przedmiotów i daty nabycia | Podsumowanie wartości kolekcji (niezbędne) | Ujawnienie informacji o majątku (może ułatwić kradzież); uszkodzenie danych przez błędną lub ujemną wartość | Dane tylko lokalnie; walidacja BR-01 w aplikacji i `CHECK (value_minor >= 0)` w bazie |
| Identyfikatory UUID i klucze obce | Powiązanie przedmiotu z kolekcją (techniczne, niezbędne) | Niewielkie ryzyko prywatności (losowe, nie identyfikują osoby); ryzyko osieroconych rekordów | Klucz obcy z `ON DELETE RESTRICT`, włączony `PRAGMA foreign_keys` przy każdym połączeniu |
| Plik bazy SQLite w pamięci aplikacji | Trwały zapis (niezbędny) | Dane nie są szyfrowane przez aplikację; kopie zapasowe systemu mogą je zawierać | Piaskownica systemu, wyłączenie kopii zapasowej lub szyfrowanie, jeśli dane byłyby wrażliwe |

Aplikacja nie ma kont, loginów ani danych osobowych użytkownika, a dane demonstracyjne są fikcyjne. Zbiera więc minimum danych potrzebnych do działania.

### 2. Dwa scenariusze nadużycia lub utraty danych

1. **Zgubienie lub kradzież telefonu, dostęp osoby trzeciej.** Skutek: ujawnienie, co kto kolekcjonuje i ile to jest warte. Środki: blokada ekranu i szyfrowanie pamięci przez system, ewentualnie blokada samej aplikacji (biometria), przechowywanie bazy wyłącznie w prywatnej pamięci aplikacji, a nie we wspólnych folderach [6].
2. **Utrata danych: odinstalowanie aplikacji, awaria urządzenia, przypadkowe usunięcie albo błąd migracji bazy.** Skutek: bezpowrotna utrata całej ewidencji, bo nie ma serwera ani kopii. Środki: potwierdzenie przed usunięciem, blokada usuwania kolekcji z przedmiotami (BR-04), wersjonowane migracje (`PRAGMA user_version`), a w dalszym rozwoju eksport danych do pliku jako kopia zapasowa (propozycja, nie jest zrealizowane).

### 3. Dlaczego dane lokalne nie są w pełni bezpieczne

Przechowywanie lokalne oznacza tylko, że dane nie opuszczają urządzenia. Chroni to przed przechwyceniem w sieci i wyciekiem z serwera, ale nie przed innymi zagrożeniami. Piaskownica systemu izoluje aplikacje od siebie, jednak wewnętrzna pamięć aplikacji jest uznawana za bezpieczną tylko wtedy, gdy urządzenie nie jest zrootowane [6]. Dostęp fizyczny do odblokowanego telefonu, kopie zapasowe, złośliwe oprogramowanie z podwyższonymi uprawnieniami i zrzuty ekranu omijają to zabezpieczenie. Standard OWASP MASVS wyróżnia osobną grupę wymagań dotyczących przechowywania danych (MASVS-STORAGE) właśnie dlatego, że bezpieczne składowanie wymaga świadomych decyzji, a nie tylko wyboru miejsca zapisu [5]. Do tego dochodzi dostępność: dane tylko na jednym urządzeniu bez kopii są pojedynczym punktem awarii.

**Wnioski i źródła:** [5], [6]. Dane w projekcie są mało wrażliwe, więc lokalna baza w piaskownicy jest rozsądnym kompromisem. Przy wrażliwszych danych potrzebne byłoby szyfrowanie bazy i kopia zapasowa.

## T4. Dostępność i odpowiedzialne projektowanie

### 1. Trzy problemy dostępności możliwe w aplikacji

**a) Kontrast kolorów.** Aktywny "chip" (filtr, sortowanie, wybór kolekcji) ma biały tekst na niebieskim tle `#5b8cff`. Obliczony według wzoru WCAG kontrast wynosi około **3,2:1**, a dla zwykłego tekstu poziom AA wymaga co najmniej 4,5:1 [8]. Pozostałe pary kolorów są poprawne: tekst główny na tle ok. 15,4:1, tekst wyciszony ok. 6,5 do 7,5:1, kolor błędu ok. 5,7 do 6,5:1. *Wykrycie:* kalkulator kontrastu lub narzędzie dostępności systemu (np. Accessibility Inspector, Accessibility Scanner). *Naprawa:* ciemniejszy kolor akcentu albo ciemny tekst na jasnym akcencie, po czym ponowny pomiar.

**b) Brak informacji dla czytników ekranu.** Wiersze list i "chipy" to elementy dotykowe, w których (do sprawdzenia w kodzie) nie ustawiono roli (`accessibilityRole="button"`), a stan "wybrany" jest przekazany tylko kolorem tła, co czytnik ekranu pominie [7]. Warto też sprawdzić, czy pola formularzy mają etykiety zrozumiałe dla czytnika. *Wykrycie:* ręczny test z VoiceOver (iOS) i TalkBack (Android) oraz reguły lintu dostępności dla React Native. *Naprawa:* dodać `accessibilityRole`, `accessibilityState={{ selected }}` i `accessibilityLabel` tam, gdzie tekst nie opisuje akcji.

**c) Wielkość celów dotyku i ręczne wpisywanie daty.** "Chipy" są niewysokie (rzędu 30 punktów, do zmierzenia na urządzeniu). Spełnia to minimum WCAG 2.2 (24×24 px) [9], ale jest mniej od zalecanych większych celów. Data nabycia jest wpisywana ręcznie w formacie `RRRR-MM-DD`, co jest uciążliwe dla osób z trudnościami motorycznymi i łatwo o pomyłkę. *Wykrycie:* test na prawdziwym urządzeniu i narzędzia sprawdzające rozmiar celów. *Naprawa:* większe pola dotyku (padding), natywny wybierak daty zamiast pola tekstowego.

### 2. Zabezpieczenie przed nieodwracalnym usunięciem

W projekcie zastosowane są dwa zabezpieczenia: **okno potwierdzenia** z nazwą usuwanego elementu i wyróżnionym przyciskiem "Usuń" oraz **blokada usunięcia kolekcji z przedmiotami** (BR-04). Dane są tylko lokalne, więc usunięcie jest nieodwracalne, a potwierdzenie kosztuje jedno dotknięcie. Lepszym rozwiązaniem byłoby dodatkowo **cofnięcie** (komunikat "Cofnij" po usunięciu, realizowany przez oznaczanie rekordu jako usuniętego i ostateczne skasowanie po chwili) albo eksport kopii zapasowej, bo użytkownicy przyzwyczajają się do okien potwierdzenia i klikają je odruchowo, a możliwość cofnięcia chroni także w takich sytuacjach.

### 3. Nieetyczny wzorzec projektowy do uniknięcia

W aplikacji do ewidencji własnych danych niedopuszczalny byłby wzorzec polegający na **uwięzieniu danych użytkownika**: łatwo dane wprowadzić, ale trudno wyeksportować lub usunąć, np. przez ukrycie eksportu za płatną opcją albo utrudnienie kasowania. Drugi wzorzec to "confirmshaming", czyli zawstydzające komunikaty przy odrzuceniu propozycji (np. "Nie, wolę stracić swoje dane"). Obydwa należą do tzw. deceptive design (dark patterns), czyli wzorców, które nakłaniają użytkownika do działań, których nie zamierzał [10][11].

**Analiza i źródła:** [7], [8], [9], [10], [11]. Wartości kontrastu obliczone własnym skryptem według definicji względnej luminancji z WCAG.

## T5. Audyt i decyzje inżynierskie

### 1. Trzy ryzyka jakościowe

| Ryzyko | Prawdopodobieństwo (1–3) | Wpływ (1–3) | Priorytet i uzasadnienie | Działanie |
| ------ | -----------------------: | ----------: | ------------------------ | --------- |
| Brak automatycznych testów warstwy bazy danych. Błąd w obsłudze kluczy obcych (włączanych tylko przy tworzeniu tabel, nie przy każdym połączeniu) wykryłem dopiero w przeglądzie kodu, a nie testem | 2 | 3 | **6 (wysoki).** Dotyczy wymagania BR-04 i kryterium akceptacji "blokada usunięcia z zależnościami", więc błąd łamie obowiązkowy scenariusz | Poprawka została wprowadzona; dodać test integracyjny repozytoriów (SQLite w pamięci) oraz test sprawdzający, że klucze obce są włączone |
| Testy tylko na jednym urządzeniu (iPhone), brak testów na Androidzie i na innych rozmiarach ekranu. Już znalazłem błędy układu zależne od systemu | 3 | 2 | **6 (wysoki).** Błędy są prawdopodobne, ale ich skutek jest ograniczony (ekran nieczytelny, dane bezpieczne) | Sprawdzić aplikację na Androidzie i na mniejszym ekranie; poprawić układ i dostępność |
| Utrata danych użytkownika: dane tylko lokalne, bez kopii zapasowej, a usunięcie nieodwracalne | 2 | 2 | **4 (średni).** Dla ewidencji hobbystycznej skutek jest dotkliwy, ale nie krytyczny dla zaliczenia | Zachować potwierdzenie usuwania, w dalszym rozwoju dodać eksport danych i cofnięcie usunięcia |

### 2. Kolejność działań i uzasadnienie

1. **Testy bazy i kluczy obcych.** Pierwsze, bo chronią obowiązkową regułę ze specyfikacji (BR-04), a wykryty błąd pokazał, że bez testu mogła przejść niezauważona. Naprawa jest tania, a skutek braku naprawy dotyczy oceny projektu.
2. **Test na Androidzie i innych ekranach.** Drugie, bo ryzyko ma ten sam priorytet liczbowy, ale mniejszą szkodliwość: nie psuje danych ani reguł biznesowych.
3. **Eksport i cofnięcie usunięcia.** Ostatnie, bo mają najniższy priorytet, a jednocześnie są rozszerzeniem funkcji, a nie poprawą błędu.

Rozstrzygnięciem remisu (oba ryzyka mają wartość 6) jest to, co zagraża wymaganiom obowiązkowym i poprawności danych, a dopiero potem wygodzie użytkowania.

### 3. Kompromis między terminem a jakością

W projekcie przy ograniczonym czasie kompromisem było pominięcie testów integracyjnych i interfejsu (sprawdzałem je ręcznie), niesprawdzenie aplikacji na Androidzie oraz odłożenie rozszerzeń, takich jak zdjęcia, eksport danych czy wybierak daty. Takie ograniczenia są akceptowalne, bo nie zagrażają podstawowej poprawności aplikacji. **Nie wolno poświęcić poprawności i spójności danych:** reguł BR-01 (brak wartości ujemnych), BR-02 (dokładna suma, stąd kwoty w groszach zamiast liczb zmiennoprzecinkowych), BR-04 (integralność relacji) ani trwałości zapisu. Błąd w tych obszarach psuje dane użytkownika, a tego nie da się później naprawić poprawką wyglądu.

**Wnioski i źródła:** [1], [2], [5]. Priorytety ocenione według iloczynu prawdopodobieństwa i wpływu (skala 1 do 3).

## Bibliografia

1. Vocke H., *The Practical Test Pyramid*, martinfowler.com, https://martinfowler.com/articles/practical-test-pyramid.html (dostęp: 17.12.2026).
2. Fowler M., *On the Diverse And Fantastical Shapes of Testing*, martinfowler.com, 2021, https://martinfowler.com/articles/2021-test-shapes.html (dostęp: 17.12.2026).
3. Atlassian, *Continuous integration vs. delivery vs. deployment*, https://www.atlassian.com/continuous-delivery/principles/continuous-integration-vs-delivery-vs-deployment (dostęp: 17.12.2026).
4. GitHub Docs, *Building and testing Node.js*, https://docs.github.com/actions/use-cases-and-examples/building-and-testing/building-and-testing-nodejs (dostęp: 17.12.2026).
5. OWASP, *Mobile Application Security Verification Standard (MASVS)*, https://mas.owasp.org/MASVS/ (dostęp: 17.12.2026).
6. Android Developers, *Sensitive Data Stored in External Storage*, https://developer.android.com/privacy-and-security/risks/sensitive-data-external-storage (dostęp: 17.12.2026).
7. React Native, *Accessibility*, https://reactnative.dev/docs/accessibility (dostęp: 17.12.2026).
8. W3C, *Understanding SC 1.4.3: Contrast (Minimum) (Level AA)*, WCAG 2.2, https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html (dostęp: 17.12.2026).
9. W3C, *Understanding SC 2.5.8: Target Size (Minimum) (Level AA)*, WCAG 2.2, https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum (dostęp: 17.12.2026).
10. Gray C. M., Santos C., Bielova N., *Towards a Preliminary Ontology of Dark Patterns Knowledge*, CHI EA 2023, https://doi.org/10.1145/3544549.3585676 (dostęp: 17.12.2026).
11. Springer, rozdział o dark patterns (deceptive design) i ich podstawach psychologicznych, https://link.springer.com/chapter/10.1007/978-3-031-28643-8_9 (dostęp: 17.12.2026).

## Oświadczenie o sposobie wykonania

**Źródła i narzędzia wykorzystane przy przygotowaniu opracowania (w tym AI, jeśli użyto):** Przy przygotowaniu opracowania korzystałem z asystenta AI Claude (Anthropic), który pomógł zebrać źródła z bibliografii i przygotować szkic odpowiedzi na podstawie kodu mojego projektu CollectionTracker. Przykłady, reguły, przypadki testowe i ryzyka dotyczą mojego projektu; wartości kontrastu zostały obliczone skryptem według wzoru z WCAG. Treść sprawdziłem i dostosowałem do własnego projektu. Źródła z bibliografii należy otworzyć i przejrzeć przed oddaniem. _(Potwierdź prawdziwość tego oświadczenia przed oddaniem lub popraw je zgodnie ze stanem faktycznym.)_

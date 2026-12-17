# Laboratorium 2 — sprawozdanie teoretyczne

**Imię i nazwisko:** Łukasz Gołuch
**Grupa:**  41_Ing_FD_ST_7
**Data:**

## Zasady opracowania

1. Odpowiedz samodzielnie, korzystając z materiałów udostępnionych na Moodle oraz dodatkowych źródeł technicznych (np. oficjalnej dokumentacji).
2. Nie ograniczaj odpowiedzi do definicji. Wyjaśniaj własnymi słowami, uzasadniaj wnioski i podawaj przykłady.
3. W zadaniach odnoszących się do projektu użyj **własnego, przydzielonego tematu aplikacji**.
4. Podaj źródła wykorzystane do opracowania odpowiedzi. Sam link bez wskazania, do czego został wykorzystany, nie wystarcza.

## T1. Podejścia do tworzenia aplikacji mobilnych

**Polecenie:** Zbadaj cztery podejścia: natywne, wieloplatformowe, hybrydowe (WebView) i PWA.

**A.** Uzupełnij tabelę. Zwróć uwagę, że „wieloplatformowe” i „hybrydowe” nie muszą oznaczać tego samego.

| Kryterium                    | Natywne | Wieloplatformowe | Hybrydowe (WebView) | PWA |
| ---------------------------- | ------- | ---------------- | ------------------- | --- |
| Sposób tworzenia interfejsu  |         |                  |                     |     |
| Dostęp do funkcji urządzenia |         |                  |                     |     |
| Dystrybucja aplikacji        |         |                  |                     |     |
| Typowe ograniczenie          |         |                  |                     |     |
| Przykładowa technologia      |         |                  |                     |     |

**B.** Wybierz dwa podejścia do aplikacji wymagającej działania bez internetu i dostępu do aparatu. Porównaj je, wskazując założenia i ryzyka.

Flutter . Założenia : lokalna baza (np.SQLite) działa bez sieci i działa z aparatem przez natywne api.
Ryzyka : zależność do utrzymania pluginó, koniecznićś obsługi uprawnień osobno na każdym systemie, większy rozmiar aplikaji, proces publikacji w sklepach

Pwa Założenie: service worker cache'uje zasoby do bazy danych aparat działa przez prosty kwałaeł kodu. Ryzyka: System może wyczyścić pamięć lokalną , niższa kontrola nad jakością zdjęć i uprawnień.

**C.** Wskaż źródła, na podstawie których dokonałeś porównania.

[**Źródła:**](https://api.flutter.dev/?_gl=1*vrmhgy*_gcl_au*MTMxNDAzNjYyMS4xNzkzODYzMjM3*_ga*MTIwNTk0NTg1OS4xNzkzODYzMjM3*_ga_04YGWK0175*czE3OTM4NjMyMzYkbzEkZzAkdDE3OTM4NjMyMzYkajYwJGwwJGgw)
https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps


## T2. Architektura i podział odpowiedzialności

**Polecenie:** Wyjaśnij, dlaczego oddzielenie interfejsu, logiki aplikacji i dostępu do danych jest przydatne w projekcie CRUD.

**A.** Opisz własnymi słowami odpowiedzialność trzech wymienionych obszarów. Podaj po jednym przykładzie operacji, która powinna należeć do każdego z nich.

**Odpowiedź:**

UI - Wyświetla dane, zbiera wejście użytkownika i pokazuje komunikaty,
Logika apliakcji - reguły biznesowe i orkiestacja operacji
Dostęp do danych - odczyt i zapis do trwałego magazyny, ukryty za interfejsem repozytorium

Rozdzielenie jest przydatne, bo zmiana jednej warstwy (np. bazy danych) nie wymusza przepisywania pozostałych. Logikę można też testować bez uruchamiania interfejsu, a kod jest czytelniejszy. 

**B.** Rozważ sytuację: ekran formularza bezpośrednio zapisuje dane do bazy, sprawdza reguły biznesowe i wyświetla komunikaty. Zidentyfikuj **dwa konkretne problemy** takiego rozwiązania i zaproponuj zmianę.

1. Utrudnione testwoanie i duplikacja reguł. Nie da się ich przetstować przez UI.
2. Silen przwiązanie ze sposobem przechowywania. Zmiana bazy (np sql -> api) wymusza przepisywanie całej aplikacji  i błąd zapisu

**C.** Naszkicuj przepływ danych podczas dodawania rekordu w Twojej aplikacji (diagram Mermaid albo opis kolejnych kroków). Nazwij odpowiedzialne komponenty.

**Diagram / opis:**

Użytkownik --> Formularz UI  <---> Logika (expanese service) --> dane (expanseRepository) --> Sql
                               /\                               
                            Niepoprawne dane 

## T3. Model danych i reguły biznesowe

**Polecenie:** Zaprojektuj model danych na podstawie **własnych wymagań biznesowych**.

**A.** Wskaż co najmniej dwie encje, ich atrybuty (z typami danych) oraz relację. Zaznacz identyfikatory i pola wymagane.

| Encja | Atrybut | Typ | Wymagane? | Uzasadnienie |
| ----- | ------- | --- | --------- | ------------ |
|       |         |     |           |              |

**B.** Przedstaw diagram relacji encji (np. Mermaid `erDiagram`) albo własny czytelny schemat.

**Diagram:**

<!-- Uzupełnij -->

**C.** Opisz **dwie reguły biznesowe** specyficzne dla Twojego projektu. Dla każdej podaj przypadek poprawny i niepoprawny.

**Odpowiedź:**

Zapisywanie w bazie danych  listy kolekcji po których urzytkownik może przechodzić

## T4. Nawigacja i zarządzanie stanem

**Polecenie:** Zaplanuj sposób przechodzenia między ekranami oraz przepływ informacji w aplikacji.

**A.** Zidentyfikuj co najmniej trzy ekrany własnej aplikacji. Dla każdego określ jego cel, dane wejściowe i możliwe akcje użytkownika.

| Ekran | Cel | Dane wejściowe | Akcje użytkownika |
| ----- | --- | -------------- | ----------------- |
|  menu |przedstawienie  aplikacji i zapoznaie z nią użytkownika |  linki do podstron             | kliknięcie z jednych z linków       |
|  widok kolekcji      | przedstawienie zapisanych przedmiotów użytkownika i opisy     |   id , nazwa ,descp ,img          |  przewertowanie przez swoją liste oraz znalezienie intresującego go przedmiotu                 |
|       |     |                |                   |

**B.** Wyjaśnij różnicę między stanem lokalnym formularza a danymi utrwalonymi. Opisz, co powinno się wydarzyć po zapisaniu nowego rekordu i powrocie do listy.

**Odpowiedź:**

Stan lokalny formularza to tymczasowa kopia danych edytowana w interfejsie (wartości pól, błędy walidacji, flagi „dirty“). Istnieje tylko w pamięci komponentu i znika po odświeżeniu strony lub opuszczeniu formularza. Dane utrwalone to rekordy zapisane w bazie danych przez backend. Są źródłem prawdy, przetrwają restart aplikacji i są widoczne dla innych użytkowników oraz ekranów.

**C.** Wskaż jeden problem wynikający z niespójności stanu między ekranami i zaproponuj sposób jego uniknięcia.

**Odpowiedź:**

Problem: użytkownik edytuje rekord na ekranie szczegółów i zapisuje zmiany, ale po powrocie na listę widzi starą wartość, bo lista nadal korzysta z własnej, nieaktualnej kopii danych (np. z cache’u pobranego wcześniej).

Jak uniknąć: trzymać dane w jednym wspólnym źródle (np. cache zapytań) i po udanym zapisie unieważnić je lub zaktualizować, tak aby wszystkie ekrany czytały to samo. W React Query wystarczy invalidateQueries(['records']) po sukcesie mutacji.

## T5. Trwałość danych, walidacja i błędy

**Polecenie:** Zbadaj konsekwencje wyboru mechanizmu przechowywania danych i zaplanuj obsługę sytuacji niepoprawnych.

**A.** Porównaj przechowywanie danych wyłącznie w pamięci aplikacji z lokalną trwałą bazą danych. Kiedy dane zostaną utracone? Które podejście spełnia wymagania Twojego projektu?

**Odpowiedź:**

Przechowywanie danych wyłącznie w pamięci aplikacji ma kilka zalet jak i minusów.

Zalety przechowywania danych w pamięci aplikacji: 
1. Prosta implementacja w kodzie,
2. Ekstremalnie szybkie i niskie opóźnienie 

Wady przechowywanie danych w pamięci aplikacji:
1. Ulotność danych (Zapisywany jest w RAM) jest nietrwały zapis,
2. Mała skalowalność spowodowana przechowywaniem tylko w pamięci apliakcji
3. Duże zużycie zasobów komputera. Może to doprowa

Zalety Przechowywania danych w bazie danych:
1. Trwałe zapisy danych. Dane nie znikają po wyłączeniu czy awari aplikacji.
2. Niezależność do sieci dane w 100% offline. 
3. Większa pojemniść i mniejsze zuzycie zasobów takich jak ram czy procesor. Dane są przechowywane na urządzenie w pamięci.

Wady Przechowywania danych w bazie danych:
1. Niższa wydajność zapisu oraz odzcytu danych nawet najszybsze SSD nie są tak szybkie jak ram
2. Mała plastyczność kodu gdy dodaje się nową tabelke trzeba przepisywać dużo kodu aplikacji
3. Wydajność uzaleśniona od urządzenia urzytkownika.


**B.** Wskaż trzy przypadki walidacji wynikające z wymagań Twojej aplikacji. Dla każdego określ warunek oraz komunikat dla użytkownika.

| Pole / operacja | Warunek poprawności | Przykład błędnych danych | Komunikat |
| --------------- | ------------------- | ------------------------ | --------- |
|                 |                     |                          |           |


**C.** Opisz zachowanie aplikacji w dwóch sytuacjach: (1) lista nie zawiera rekordów; (2) zapis danych kończy się błędem. Wyjaśnij, co użytkownik powinien zobaczyć i dlaczego.

**Odpowiedź:**

Użytkownik zobczy stan pusty zwaierajćy czytelną grafike i ikon albo napis brak elementów. Dlaczego bo w liscie czy w bazie danych nie ma rzadnych zapisów.

Gdy zapis skończy się błędem użytkownik dostaje powidomienie o błędzie zapisu i kokd eroro

## Wnioski końcowe

1. Która decyzja architektoniczna w Twoim projekcie jest obecnie najważniejsza i dlaczego?
2. Jaką kwestię musisz jeszcze zweryfikować przed dalszą implementacją?

**Wnioski:**

Dobre stworzenie stróktury aplikaji jest stworzenie doberego zapisu 

## Bibliografia / wykorzystane źródła

Dla każdego źródła podaj tytuł, adres lub identyfikator, datę dostępu (dla źródeł internetowych) oraz zadanie, w którym je wykorzystano.

1. claude.ai
2. google.com
3. <!-- Uzupełnij -->

Ocena uwzględnia poprawność merytoryczną, kompletność, uzasadnienie decyzji, odniesienie do własnego projektu oraz jakość dokumentacji. Samo przepisanie definicji bez analizy nie jest wystarczające.

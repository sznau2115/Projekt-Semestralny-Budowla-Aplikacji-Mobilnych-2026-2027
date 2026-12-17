# Laboratorium 3 — sprawozdanie teoretyczne

**Imię i nazwisko:**   Łukasz Gołuch
**Grupa:**  41_INF_FD_ST_7
**Data:**19.11.2026

## T1. Ewolucja technologii frontendowych

1. Wybierz **trzy istotne zmiany** w rozwoju interfejsów: od klasycznych stron WWW do współczesnych aplikacji mobilnych.
2. Dla każdej wskaż: problem wcześniejszego podejścia, nowe rozwiązanie oraz nowy koszt/ograniczenie.
3. Wskaż jedną zmianę, która Twoim zdaniem miała największy wpływ na sposób projektowania aplikacji CRUD. Uzasadnij wybór.

| Zmiana / okres | Problem wcześniejszego podejścia | Co się poprawiło? | Jaki nowy problem powstał? |
| -------------- | -------------------------------- | ----------------- | -------------------------- |
| AJAX u architektura Spa powoła lat 2000 - lata 2010    | Każda akcja przy użyciu przez uzytkownika formularza zmainy strony zmuszało ją do przeładowania z tego powodu zabierało tyle transeferu                     
| Interfesjy stały się płyniejsze oraz bardziej responsywne przez pobieranie danych w tle (REST API /JSON) a aktualizowane są tylko fragmenty w widoku tylko które muszą zostać zmienione       
| O wiele bardziej skomplikowane zarządzanie stanem aplikacji oraz więkzy narzut na wydajność przeglądarki               |
| Architektura komputerowa i Design Systemu 2013 - React     | Interfejsy budowano jako sztywne szablony stron z użyciem globalnego css co prowadziło do konfliktu stylów oraz powielania kodu i niespójności wyglądów wielu podstron                     | Podzielono interfejsy na niezależne i reużywalne klocki (takie jak przyciski, formularze) ze własną logiką  oraz zasadami projektowania       |
 Wysoki próg wejścia złożona konfiguracja narzdzi budujących oraz tak zwanego overenginiring przy dość prostych projektach                |
|Projektowanie pod dotyk, gest i tryb offline  lata 2010 - dziś    | Interfejsy   były zaprojektowane pod mysz oraz klawiature i a czyjniki dotykowe miały dość niską precyzje porównując do klasycznej klawiatury i myszki|
Wprowdzenie nowych języków jak React Native, Dart czy Flutter . Polepszyły też się czyjniki dotyku oraz wprowadzono wzory na tworzenie aplikacji wieloplatformowych| Wysoki próg wejścia. Mniejsza gęstość informacji przez zapotrzebowanie interfejsów mobilnych               |

**Uzasadnienie:** [uzupełnij]

## T2. Imperatywne i deklaratywne budowanie UI

1. Wyjaśnij różnicę między tymi podejściami, **nie ograniczając się do definicji**.
2. Wymyśl przykład zmiany listy po dodaniu elementu i opisz przebieg w obu podejściach (możesz użyć pseudokodu).
3. Zidentyfikuj **dwie potencjalne trudności** deklaratywnego podejścia.

**Odpowiedź i przykład:** W podejściu imperatywnym opisuję krok po kroku, jak zmienić ekran (znajdź element, dodaj, zaktualizuj licznik). To ja pilnuję, żeby wszystko było spójne. W deklaratywnym opisuję, jak ekran ma wyglądać dla danego stanu, a framework sam robi zmiany. Dzięki temu jest jedno źródło prawdy, czyli stan.

Imperatywnie 

OnAdd():
    li = createElement("li"); li.text = input.vale
    list.append(li)
    counter.text = list.children.length
    emptyMessage.hide()

Deklaratywnie:
    JS
    let items = [];

function render() {
  document.getElementById('count').textContent = `${items.length} elementów`;
  
  const list = document.getElementById('list');
  list.innerHTML = items.map(item => `<li>${item.name}</li>`).join('');
}

const add = (name) => {
  items = [...items, newItem(name)];
  render();
};

## T3. Stan, komponenty i przepływ danych

1. Wybierz dwie funkcjonalności z przydzielonego projektu, w których pojawia się stan.
2. Określ, które informacje są tymczasowe, współdzielone między ekranami i trwałe.
3. Zaproponuj podział odpowiedzialności na komponenty / warstwy. Uzasadnij, gdzie powinny znajdować się reguły biznesowe.
4. Opisz sytuację, w której nieprawidłowe zarządzanie stanem powoduje niespójność UI.

| Funkcjonalność | Rodzaj stanu | Kto nim zarządza? | Ryzyko niespójności |
| -------------- | ------------ | ----------------- | ------------------- |
| [uzupełnij]    | [uzupełnij]  | [uzupełnij]       | [uzupełnij]         |
| [uzupełnij]    | [uzupełnij]  | [uzupełnij]       | [uzupełnij]         |

**Uzasadnienie:** [uzupełnij]

## T4. CRUD, walidacja i reguły biznesowe

1. Dla głównej encji własnego projektu opisz po jednym **nietrywialnym** scenariuszu Create, Read, Update i Delete.
2. Zaproponuj **dwie walidacje techniczne** oraz **jedną regułę biznesową**; wyjaśnij różnicę.
3. Zidentyfikuj problem, jaki może wystąpić przy usunięciu rekordu powiązanego z inną encją. Zaproponuj politykę postępowania.

| Operacja | Scenariusz i warunki | Możliwy błąd | Jak powinien zareagować system? |
| -------- | -------------------- | ------------ | ------------------------------- |
| Create | Dodaję przedmiot „Znaczek 1924" do kolekcji, w której jest już taka nazwa (inna wielkość liter) | Duplikat lub pusta nazwa | Obciąć spacje, sprawdzić unikalność, pokazać komunikat i nie zapisywać |
| Read | Otwieram szczegóły przedmiotu, który został już usunięty | Brak rekordu, błąd lub pusty ekran | Pokazać „nie znaleziono przedmiotu" i powrót do listy |
| Update | Zmieniam nazwę na taką, która już jest w kolekcji, albo przenoszę do innej kolekcji | Naruszenie unikalności, nieistniejąca kolekcja | Zwalidować tak jak przy dodawaniu, przy błędzie zostawić starą wersję |
| Delete | Usuwam kolekcję, która ma przedmioty | Osierocone przedmioty, utrata danych | Potwierdzenie z liczbą przedmiotów, potem polityka usuwania |


**Walidacje i reguła biznesowa:** 
Walidcja techniczna 1: nazwa niepusta po obcięciu spacki i maks. 200 znaków
Walidacja techniczna 2: rok musi się zgadzać albo być z przewidowanego okresu
Reguła biznesowa: nazwa przedmiotu jest unikalna w obrębie aplikacji

**Polityka usuwania:** Aplikacja pyta o potwierdzenie użytkownika i pokazuje ile zostanie usunięte

## T5. Trwałość, błędy i jakość rozwiązania

1. Porównaj dwa możliwe sposoby przechowywania danych dla niewielkiej aplikacji CRUD (np. magazyn klucz–wartość i relacyjna baza lokalna). Nie zakładaj, że oba są równie dobre dla wszystkich danych.
2. Zaprojektuj test manualny, który **udowodni trwałość** danych po zamknięciu i ponownym uruchomieniu aplikacji.
3. Opisz zachowanie aplikacji przy nieudanym zapisie oraz przy próbie wprowadzenia danych niepoprawnych.
4. Wskaż, co byłoby trudne do przetestowania, gdyby logika biznesowa znajdowała się wyłącznie w kodzie widoku.

| Kryterium                   | Rozwiązanie A: Magazyn kluczy | Rozwiązanie B: lokalna baza danych |
| --------------------------- | ---------------------- | ---------------------- |
| Obsługa relacji             | Brak natywnych relacji; powiązania trzeba modelować ręcznie (np. zagnieżdżone obiekty lub identyfikatory w kluczu/wartości).           | Natywna obsługa relacji (klucze obce, JOIN), spójność referencyjna i integralność danych.          |
| Złożoność implementacji     | Niska - dość prosty odczyt oraz zapis po kliczu, brak schematu importu           | średnia - wymaga definicji tabel oraz schematów            |
| Aktualizacja i wyszukiwanie | Szbki ocdczyt oraz zapis po znanym kluczu filtrowanie i wyszuiwanie na polach wymaga wczytania i przeszukania w pamięcu            | Wydajne wyszukiwanie filtrowanie po kolumnach. Precyzyja zmianan rekordów           |
| Ograniczenia                | Słbo nadaje się do złożonych zapytań, relacji u częstych modyfikacji na duzych zbiorach            |  Więkzsy narzut i knofiguracji przy bardzo             |

**Test trwałości (kroki, dane, oczekiwany wynik):** [uzupełnij]

**Obsługa błędów i testowalność:** [uzupełnij]

## Źródła i samodzielność opracowania

Podaj **co najmniej trzy źródła**, w tym **minimum dwa fragmenty oficjalnej dokumentacji** (tytuł, adres, data dostępu). Wskaż, do którego zadania każde źródło zostało wykorzystane (w tym AI, jeśli użyto).

1. gemini.google.com
2. (https://www.sqlite.org/foreignkeys.html)
3. [uzupełnij]

**Które stwierdzenie z materiałów źródłowych zweryfikowano w innym źródle i dlaczego?** [uzupełnij]

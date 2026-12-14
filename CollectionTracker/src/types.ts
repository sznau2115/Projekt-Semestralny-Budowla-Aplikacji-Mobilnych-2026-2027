export type Collection = {
    id: string;
    name: string;
    description?: string; // opis kolekcji (opcjonalny)
};

export type Item = {
    id: string; // id przedmiotu
    parentId: string; // id kolekcji, do której należy przedmiot
    name: string; // nazwa przedmiotu
    valueMinor: number; // wartość w groszach (liczba całkowita)
    dateAcquired: string; // "YYYY-MM-DD"
};
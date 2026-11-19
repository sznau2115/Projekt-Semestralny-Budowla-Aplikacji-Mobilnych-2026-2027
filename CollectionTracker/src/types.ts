export type Collection = {
    id: string;
    name: string; 
    description: string; // opis kolekcji
    items: Item[]; // tablica przedmiotów należących do kolekcji
};

export type Item = {
    id: string; // id przedmiotu
    parentID: string; // id kolekcji, do której należy przedmiot
    name: string, // nazwa przedmiotu
    valueMinor: number; // wartość w groszach albo innej jednostce
    dateAcquired: string; // "YYYY-MM-DD" format
};
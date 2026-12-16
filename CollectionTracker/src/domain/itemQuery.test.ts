import { DEFAULT_QUERY, filterAndSortItems } from "./itemQuery";
import { Item } from "../types";

const items: Item[] = [
    { id: "1", parentId: "c1", name: "Moneta 1 zł", valueMinor: 1000, dateAcquired: "2026-03-10" },
    { id: "2", parentId: "c1", name: "Znaczek", valueMinor: 500, dateAcquired: "2026-01-05" },
    { id: "3", parentId: "c2", name: "moneta 5 zł", valueMinor: 5000, dateAcquired: "2026-06-20" },
    { id: "4", parentId: "c2", name: "Żeton", valueMinor: 200, dateAcquired: "2026-02-01" },
];

const ids = (list: Item[]) => list.map((i) => i.id);

describe("filterAndSortItems", () => {
    it("bez filtrów zwraca wszystko, domyślnie po nazwie rosnąco", () => {
        expect(ids(filterAndSortItems(items, DEFAULT_QUERY))).toEqual(["1", "3", "2", "4"]);
    });

    it("FR-05: szuka po nazwie bez rozróżniania wielkości liter", () => {
        const result = filterAndSortItems(items, { ...DEFAULT_QUERY, search: "MONETA" });
        expect(ids(result)).toEqual(["1", "3"]);
    });

    it("ignoruje białe znaki wokół frazy", () => {
        const result = filterAndSortItems(items, { ...DEFAULT_QUERY, search: "  znaczek " });
        expect(ids(result)).toEqual(["2"]);
    });

    it("FR-06: filtruje po kolekcji", () => {
        const result = filterAndSortItems(items, { ...DEFAULT_QUERY, parentId: "c2" });
        expect(ids(result)).toEqual(["3", "4"]);
    });

    it("FR-06: filtruje po zakresie dat (włącznie z końcami)", () => {
        const result = filterAndSortItems(items, {
            ...DEFAULT_QUERY,
            dateFrom: "2026-02-01",
            dateTo: "2026-03-10",
        });
        expect(ids(result)).toEqual(["1", "4"]);
    });

    it("sortuje po wartości malejąco", () => {
        const result = filterAndSortItems(items, {
            ...DEFAULT_QUERY,
            sortField: "value",
            sortDirection: "desc",
        });
        expect(ids(result)).toEqual(["3", "1", "2", "4"]);
    });

    it("sortuje po dacie nabycia rosnąco", () => {
        const result = filterAndSortItems(items, {
            ...DEFAULT_QUERY,
            sortField: "dateAcquired",
        });
        expect(ids(result)).toEqual(["2", "4", "1", "3"]);
    });

    it("łączy filtry i nie zmienia oryginalnej tablicy", () => {
        const copy = [...items];
        const result = filterAndSortItems(items, {
            ...DEFAULT_QUERY,
            search: "moneta",
            parentId: "c1",
        });
        expect(ids(result)).toEqual(["1"]);
        expect(items).toEqual(copy);
    });

    it("zwraca pustą listę, gdy nic nie pasuje", () => {
        expect(filterAndSortItems(items, { ...DEFAULT_QUERY, search: "xyz" })).toEqual([]);
    });
});
import { Item } from "../types";

export type SortField = "name" | "dateAcquired" | "value";
export type SortDirection = "asc" | "desc";

export type ItemQuery = {
    search: string;
    parentId: string | null; // null = wszystkie kolekcje
    dateFrom: string | null; // "YYYY-MM-DD", włącznie
    dateTo: string | null; // "YYYY-MM-DD", włącznie
    sortField: SortField;
    sortDirection: SortDirection;
};

export const DEFAULT_QUERY: ItemQuery = {
    search: "",
    parentId: null,
    dateFrom: null,
    dateTo: null,
    sortField: "name",
    sortDirection: "asc",
};

export function filterAndSortItems(items: Item[], query: ItemQuery): Item[] {
    const needle = query.search.trim().toLowerCase();

    const filtered = items.filter(
        (item) =>
            item.name.toLowerCase().includes(needle) &&
            (query.parentId === null || item.parentId === query.parentId) &&
            (query.dateFrom === null || item.dateAcquired >= query.dateFrom) &&
            (query.dateTo === null || item.dateAcquired <= query.dateTo),
    );

    const direction = query.sortDirection === "asc" ? 1 : -1;

    return filtered.sort((a, b) => {
        let result: number;
        switch (query.sortField) {
            case "name":
                result = a.name.localeCompare(b.name, "pl", { sensitivity: "base" });
                break;
            case "dateAcquired":
                result =
                    a.dateAcquired < b.dateAcquired ? -1 : a.dateAcquired > b.dateAcquired ? 1 : 0;
                break;
            case "value":
                result = a.valueMinor - b.valueMinor;
                break;
        }
        return result * direction;
    });
}
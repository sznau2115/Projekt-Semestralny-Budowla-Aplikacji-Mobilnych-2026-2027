export class CollectionHasItemsError extends Error {
    readonly itemCount: number;

    constructor(itemCount: number) {
        super(
            `Nie można usunąć kolekcji: zawiera przedmioty (${itemCount}). ` +
                "Najpierw usuń lub przenieś przedmioty.",
        );
        this.name = "CollectionHasItemsError";
        this.itemCount = itemCount;
    }
}
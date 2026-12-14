import { randomUUID } from "expo-crypto";
import { Collection } from "../types";
import { CollectionHasItemsError } from "../domain/errors";
import { getDb } from "./database";

export type CollectionSummary = Collection & {
    itemCount: number;
    totalValueMinor: number;
};

type CollectionRow = {
    id: string;
    name: string;
    description: string | null;
};

type SummaryRow = CollectionRow & {
    item_count: number;
    total_value_minor: number;
};

function toCollection(row: CollectionRow): Collection {
    return {
        id: row.id,
        name: row.name,
        description: row.description ?? undefined,
    };
}

export async function listCollectionSummaries(): Promise<CollectionSummary[]> {
    const db = await getDb();
    const rows = await db.getAllAsync<SummaryRow>(
        `SELECT c.id, c.name, c.description,
                COUNT(i.id) AS item_count,
                COALESCE(SUM(i.value_minor), 0) AS total_value_minor
         FROM collections c
         LEFT JOIN items i ON i.parent_id = c.id
         GROUP BY c.id
         ORDER BY c.name COLLATE NOCASE`,
    );
    return rows.map((r) => ({
        ...toCollection(r),
        itemCount: r.item_count,
        totalValueMinor: r.total_value_minor,
    }));
}

export async function getCollection(id: string): Promise<Collection | null> {
    const db = await getDb();
    const row = await db.getFirstAsync<CollectionRow>(
        "SELECT id, name, description FROM collections WHERE id = ?",
        [id],
    );
    return row ? toCollection(row) : null;
}

export async function createCollection(
    name: string,
    description?: string,
): Promise<Collection> {
    const db = await getDb();
    const id = randomUUID();
    const desc = description?.trim() || null;
    await db.runAsync(
        "INSERT INTO collections (id, name, description) VALUES (?, ?, ?)",
        [id, name.trim(), desc],
    );
    return { id, name: name.trim(), description: desc ?? undefined };
}

export async function updateCollection(
    id: string,
    name: string,
    description?: string,
): Promise<void> {
    const db = await getDb();
    await db.runAsync(
        "UPDATE collections SET name = ?, description = ? WHERE id = ?",
        [name.trim(), description?.trim() || null, id],
    );
}

export async function deleteCollection(id: string): Promise<void> {
    const db = await getDb();
    const row = await db.getFirstAsync<{ n: number }>(
        "SELECT COUNT(*) AS n FROM items WHERE parent_id = ?",
        [id],
    );
    const count = row?.n ?? 0;
    if (count > 0) {
        throw new CollectionHasItemsError(count);
    }
    await db.runAsync("DELETE FROM collections WHERE id = ?", [id]);
}
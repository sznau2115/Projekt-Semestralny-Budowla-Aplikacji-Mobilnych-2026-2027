import { randomUUID } from "expo-crypto";
import { Item } from "../types";
import { ValidItem } from "../domain/validation";
import { getDb } from "./database";

type ItemRow = {
    id: string;
    parent_id: string;
    name: string;
    value_minor: number;
    date_acquired: string;
};

function toItem(row: ItemRow): Item {
    return {
        id: row.id,
        parentId: row.parent_id,
        name: row.name,
        valueMinor: row.value_minor,
        dateAcquired: row.date_acquired,
    };
}

const COLUMNS = "id, parent_id, name, value_minor, date_acquired";

export async function listItems(): Promise<Item[]> {
    const db = await getDb();
    const rows = await db.getAllAsync<ItemRow>(
        `SELECT ${COLUMNS} FROM items ORDER BY name COLLATE NOCASE`,
    );
    return rows.map(toItem);
}

export async function listItemsByCollection(parentId: string): Promise<Item[]> {
    const db = await getDb();
    const rows = await db.getAllAsync<ItemRow>(
        `SELECT ${COLUMNS} FROM items WHERE parent_id = ? ORDER BY name COLLATE NOCASE`,
        [parentId],
    );
    return rows.map(toItem);
}

export async function getItem(id: string): Promise<Item | null> {
    const db = await getDb();
    const row = await db.getFirstAsync<ItemRow>(
        `SELECT ${COLUMNS} FROM items WHERE id = ?`,
        [id],
    );
    return row ? toItem(row) : null;
}

export async function createItem(valid: ValidItem): Promise<Item> {
    const db = await getDb();
    const id = randomUUID();
    await db.runAsync(
        `INSERT INTO items (${COLUMNS}) VALUES (?, ?, ?, ?, ?)`,
        [id, valid.parentId, valid.name, valid.valueMinor, valid.dateAcquired],
    );
    return { id, ...valid };
}

export async function updateItem(id: string, valid: ValidItem): Promise<void> {
    const db = await getDb();
    await db.runAsync(
        `UPDATE items
         SET parent_id = ?, name = ?, value_minor = ?, date_acquired = ?
         WHERE id = ?`,
        [valid.parentId, valid.name, valid.valueMinor, valid.dateAcquired, id],
    );
}

export async function deleteItem(id: string): Promise<void> {
    const db = await getDb();
    await db.runAsync("DELETE FROM items WHERE id = ?", [id]);
}
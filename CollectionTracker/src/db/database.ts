import * as SQLite from "expo-sqlite";
import { CREATE_TABLES_SQL } from "./schema";

const LATEST_VERSION = 2;

async function migrate(db: SQLite.SQLiteDatabase): Promise<void> {
    const row = await db.getFirstAsync<{ user_version: number }>(
        "PRAGMA user_version",
    );
    let version = row?.user_version ?? 0;

    if (version < 1) {
        await db.execAsync(CREATE_TABLES_SQL);
        version = 1;
    }
    if (version < 2) {
        await db.execAsync(`
            ALTER TABLE collections ADD COLUMN photo_uri TEXT;
            ALTER TABLE items ADD COLUMN photo_uri TEXT;
        `);
        version = 2;
    }
    if (version !== (row?.user_version ?? 0)) {
        await db.execAsync(`PRAGMA user_version = ${LATEST_VERSION}`);
    }
}

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

export function getDb(): Promise<SQLite.SQLiteDatabase> {
    if (dbPromise === null) {
        dbPromise = (async () => {
            const db = await SQLite.openDatabaseAsync("collectiontracker.db");
            // dla każdego połączenia, nie tylko przy tworzeniu tabel
            await db.execAsync("PRAGMA foreign_keys = ON;");
            await migrate(db);
            return db;
        })();
    }
    return dbPromise;
}
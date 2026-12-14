import * as SQLite from "expo-sqlite";

import {CREATE_TABLES_SQL} from "./schema";

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

export async function getDb(): Promise<SQLite.SQLiteDatabase> {
    if (dbPromise == null) {
        dbPromise = (async () => {
            const db = await SQLite.openDatabaseAsync("collectiontracker.db");
            await db.execAsync(CREATE_TABLES_SQL);
            return db;  
        })();
    }
    return dbPromise;
}
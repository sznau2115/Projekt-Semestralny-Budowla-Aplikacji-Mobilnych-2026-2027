export const SCHEMA_VERSION = 1;

export const CREATE_TABLES_SQL = `
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS collections (
    id TEXT PRIMARY KEY NOT NULL,
    name TEXT NOT NULL,
    description TEXT
);

CREATE TABLE IF NOT EXISTS items (
    id TEXT PRIMARY KEY NOT NULL,
    parent_id TEXT NOT NULL,
    name TEXT NOT NULL,
    value_minor INTEGER NOT NULL CHECK (value_minor >= 0),
    date_acquired TEXT NOT NULL,
    FOREIGN KEY (parent_id) REFERENCES collections(id) ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS idx_items_parent ON items(parent_id);
`;
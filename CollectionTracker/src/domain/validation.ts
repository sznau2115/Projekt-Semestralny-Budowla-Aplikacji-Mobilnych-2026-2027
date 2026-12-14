// src/domain/validation.ts
import { parseMoneyToMinor } from "./money";

export type ItemFormInput = {
    name: string;
    value: string;
    dateAcquired: string;
    parentId: string | null;
};

export type ItemField = "name" | "value" | "dateAcquired" | "parentId";

export type FieldErrors = Partial<Record<ItemField, string>>;

export type ValidItem = {
    name: string;
    valueMinor: number;
    dateAcquired: string;
    parentId: string;
};

export type ValidationResult =
    | { ok: true; value: ValidItem }
    | { ok: false; errors: FieldErrors };

function isRealDate(text: string): boolean {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
    const [y, m, d] = text.split("-").map(Number);
    const date = new Date(Date.UTC(y, m - 1, d));
    return (
        date.getUTCFullYear() === y &&
        date.getUTCMonth() === m - 1 &&
        date.getUTCDate() === d
    );
}
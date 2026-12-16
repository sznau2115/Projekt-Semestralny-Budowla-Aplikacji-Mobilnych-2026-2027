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
    photoUri?: string;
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

export function validateItemInput(input: ItemFormInput): ValidationResult {
    const errors: FieldErrors = {};

    const name = input.name.trim();
    if (name === "") {
        errors.name = "Nazwa jest wymagana.";
    }

    const rawValue = input.value.trim();
    let valueMinor = 0;
    if (rawValue === "") {
        errors.value = "Wartość jest wymagana.";
    } else if (rawValue.startsWith("-")) {
        errors.value = "Wartość nie może być ujemna."; // BR-01
    } else {
        const parsed = parseMoneyToMinor(rawValue);
        if (parsed === null) {
            errors.value = "Podaj poprawną kwotę, np. 12,50.";
        } else {
            valueMinor = parsed;
        }
    }

    if (!isRealDate(input.dateAcquired)) {
        errors.dateAcquired = "Podaj poprawną datę w formacie RRRR-MM-DD.";
    }

    const parentId = input.parentId;
    if (parentId === null) {
        errors.parentId = "Wybierz kolekcję.";
    }

    if (parentId === null || Object.keys(errors).length > 0) {
        return { ok: false, errors };
    }

    return {
        ok: true,
        value: { name, valueMinor, dateAcquired: input.dateAcquired, parentId },
    };
}
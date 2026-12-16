export const MAX_NAME_LENGTH = 100;

export type CollectionFormInput = {
    name: string;
    description: string;
};

export type CollectionValidationResult =
    | { ok: true; value: { name: string; description?: string } }
    | { ok: false; errors: { name?: string } };

export function validateCollectionInput(
    input: CollectionFormInput,
): CollectionValidationResult {
    const name = input.name.trim();
    if (name === "") {
        return { ok: false, errors: { name: "Nazwa jest wymagana." } };
    }
    if (name.length > MAX_NAME_LENGTH) {
        return {
            ok: false,
            errors: { name: `Nazwa może mieć najwyżej ${MAX_NAME_LENGTH} znaków.` },
        };
    }
    const description = input.description.trim();
    return {
        ok: true,
        value: { name, description: description === "" ? undefined : description },
    };
}
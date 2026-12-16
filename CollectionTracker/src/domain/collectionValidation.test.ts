import { MAX_NAME_LENGTH, validateCollectionInput } from "./collectionValidation";

describe("validateCollectionInput", () => {
    it("akceptuje poprawną nazwę i przycina spacje", () => {
        expect(validateCollectionInput({ name: "  Monety ", description: "" })).toEqual({
            ok: true,
            value: { name: "Monety", description: undefined },
        });
    });

    it("BR-03: odrzuca pustą nazwę", () => {
        const result = validateCollectionInput({ name: "   ", description: "x" });
        expect(result.ok).toBe(false);
        if (!result.ok) expect(result.errors.name).toBeDefined();
    });

    it("odrzuca zbyt długą nazwę", () => {
        const result = validateCollectionInput({
            name: "a".repeat(MAX_NAME_LENGTH + 1),
            description: "",
        });
        expect(result.ok).toBe(false);
    });

    it("zachowuje opis, gdy jest podany", () => {
        const result = validateCollectionInput({ name: "Znaczki", description: " stare " });
        expect(result.ok && result.value.description).toBe("stare");
    });
});
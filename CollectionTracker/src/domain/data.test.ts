import { todayIso } from "./dates";

describe("todayIso", () => {
    it("zwraca lokalną datę w formacie RRRR-MM-DD", () => {
        expect(todayIso(new Date(2026, 0, 5, 0, 30))).toBe("2026-01-05");
        expect(todayIso(new Date(2026, 11, 31, 23, 59))).toBe("2026-12-31");
    });
});
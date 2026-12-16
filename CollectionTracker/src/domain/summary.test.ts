import { sumValueMinor } from './summary';
import { formatMinor, formatMoney } from './money';

describe('sumValueMinor', () => {
  it('BR-02: sumuje wartości przedmiotów dokładnie', () => {
    // 0,10 + 0,20 w float dałoby 0.30000000000000004
    expect(sumValueMinor([{ valueMinor: 10 }, { valueMinor: 20 }])).toBe(30);
  });

  it('zwraca 0 dla pustej kolekcji', () => {
    expect(sumValueMinor([])).toBe(0);
  });
});

describe('formatMinor', () => {
  it('formatuje grosze jako kwotę z przecinkiem', () => {
    expect(formatMinor(12345)).toBe('123,45');
    expect(formatMinor(50)).toBe('0,50');
    expect(formatMinor(0)).toBe('0,00');
  });
});
describe("formatMoney", () => {
    it("grupuje tysiące niełamliwą spacją", () => {
        expect(formatMoney(10005000)).toBe("100\u00A0050,00");
        expect(formatMoney(123456789)).toBe("1\u00A0234\u00A0567,89");
    });

    it("nie dodaje separatora poniżej tysiąca", () => {
        expect(formatMoney(99999)).toBe("999,99");
        expect(formatMoney(0)).toBe("0,00");
    });
});
import { sumValueMinor } from './summary';
import { formatMinor } from './money';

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
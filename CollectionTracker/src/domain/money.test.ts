import { parseMoneyToMinor } from './money';

describe('parseMoneyToMinor', () => {
  it('parsuje poprawne kwoty', () => {
    expect(parseMoneyToMinor('123,45')).toBe(12345);
    expect(parseMoneyToMinor('10')).toBe(1000);
    expect(parseMoneyToMinor('0,5')).toBe(50);
  });

  it('odrzuca kwoty ujemne i niepoprawne', () => {
    expect(parseMoneyToMinor('-5')).toBeNull();
    expect(parseMoneyToMinor('abc')).toBeNull();
    expect(parseMoneyToMinor('1,234')).toBeNull();
  });
});
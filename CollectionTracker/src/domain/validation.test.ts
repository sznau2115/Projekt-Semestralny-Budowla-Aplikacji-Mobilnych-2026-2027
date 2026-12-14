import { validateItemInput } from './validation';

const valid = {
  name: 'Moneta',
  value: '12,50',
  dateAcquired: '2026-10-18',
  parentId: 'c1',
};

describe('validateItemInput', () => {
  it('akceptuje poprawne dane i zamienia kwotę na grosze', () => {
    const result = validateItemInput(valid);
    expect(result).toEqual({
      ok: true,
      value: { name: 'Moneta', valueMinor: 1250, dateAcquired: '2026-10-18', parentId: 'c1' },
    });
  });

  it('BR-01: odrzuca wartość ujemną', () => {
    const result = validateItemInput({ ...valid, value: '-5' });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.value).toBeDefined();
  });

  it('akceptuje wartość zero', () => {
    expect(validateItemInput({ ...valid, value: '0' }).ok).toBe(true);
  });

  it('wymaga nazwy', () => {
    const result = validateItemInput({ ...valid, name: '   ' });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.name).toBeDefined();
  });

  it('odrzuca nieistniejącą datę', () => {
    const result = validateItemInput({ ...valid, dateAcquired: '2026-02-31' });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.dateAcquired).toBeDefined();
  });

  it('wymaga wybranej kolekcji', () => {
    const result = validateItemInput({ ...valid, parentId: null });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.parentId).toBeDefined();
  });
});
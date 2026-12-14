export function parseMoneyToMinor(input: string): number | null {
  const text = input.trim().replace(',', '.');

  if (!/^\d+(\.\d{1,2})?$/.test(text)) return null;

  const [whole, fraction = ''] = text.split('.');
  const grosze = Number(fraction.padEnd(2, '0'));
  const result = Number(whole) * 100 + grosze;

  return Number.isSafeInteger(result) ? result : null;
}
export function parseMoneyToMinor(input: string): number | null {
  const text = input.trim().replace(',', '.');

  if (!/^\d+(\.\d{1,2})?$/.test(text)) return null;

  const [whole, fraction = ''] = text.split('.');
  const grosze = Number(fraction.padEnd(2, '0'));
  const result = Number(whole) * 100 + grosze;

  return Number.isSafeInteger(result) ? result : null;
}
export function formatMinor(minor: number): string {
    const zloty = Math.floor(minor / 100);
    const grosze = String(minor % 100).padStart(2, "0");
    return `${zloty},${grosze}`;
}
export function formatMoney(minor: number): string {
    const [zloty, grosze] = formatMinor(minor).split(",");
    const grouped = zloty.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
    return `${grouped},${grosze}`;
}
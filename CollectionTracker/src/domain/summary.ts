// src/domain/summary.ts
export function sumValueMinor(items: { valueMinor: number }[]): number {
    return items.reduce((total, item) => total + item.valueMinor, 0);
}
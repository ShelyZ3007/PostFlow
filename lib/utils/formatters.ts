export function roundToOne(n: number): number {
  if (!isFinite(n) || isNaN(n)) return 0;
  return Math.round(n * 10) / 10;
}

export function safePercent(numerator: number, denominator: number): number {
  if (!denominator || !isFinite(denominator) || denominator === 0) return 0;
  const pct = (numerator / denominator) * 100;
  if (!isFinite(pct) || isNaN(pct)) return 0;
  return Math.round(pct);
}

export function sanitize(s: string | null | undefined): string {
  return String(s ?? '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

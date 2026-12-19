// Shared by every calculator's numeric fields.
// Typing is unclamped so intermediate digits stay editable; min/max is applied
// on blur or Enter. Empty or non-numeric drafts do not update calculations.
// The original clamp also protected project() from NaN: an annual return below
// -100% makes Math.pow() take a negative base with a fractional exponent.

export function parseFieldNumber(raw: string): number | null {
  const trimmed = raw.trim();
  if (trimmed === "" || trimmed === "-" || trimmed === "." || trimmed === "-.") return null;
  const parsed = parseFloat(trimmed);
  if (!Number.isFinite(parsed)) return null;
  return parsed;
}

export function clampField(value: number, min?: number, max?: number): number {
  let next = value;
  if (min !== undefined) next = Math.max(min, next);
  if (max !== undefined) next = Math.min(max, next);
  return next;
}

export function parseAndClampField(raw: string, min?: number, max?: number): number {
  const parsed = parseFieldNumber(raw);
  const value = parsed === null ? 0 : parsed;
  return clampField(value, min, max);
}

export function isSafeCalculatorValue(value: number): boolean {
  // Keep live calculations finite while the user is still typing.
  return Number.isFinite(value) && value > -100;
}

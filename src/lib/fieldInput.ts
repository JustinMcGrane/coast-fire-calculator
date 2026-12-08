// Shared by every calculator's updateField: parses a raw <input> string and
// clamps it to the field's own min/max. Without this, typing e.g. an annual
// return below -100% sends Math.pow() a negative base with a fractional
// exponent, which returns NaN and silently breaks every downstream number
// (chart, big-number, status copy all render "$NaN").
export function parseAndClampField(raw: string, min?: number, max?: number): number {
  const parsed = parseFloat(raw);
  let value = Number.isNaN(parsed) ? 0 : parsed;
  if (min !== undefined) value = Math.max(min, value);
  if (max !== undefined) value = Math.min(max, value);
  return value;
}

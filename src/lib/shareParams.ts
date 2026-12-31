import {
  CoastInputs,
  DEFAULT_FI_INPUTS,
  DEFAULT_INPUTS,
  DEFAULT_LONGEVITY_INPUTS,
  FiInputs,
  LongevityInputs,
} from "@/lib/coastfire";

export type SearchParamValue = string | string[] | undefined;
export type SearchParams = Record<string, SearchParamValue>;

type NumericField<T> = {
  key: keyof T & string;
  min?: number;
  max?: number;
};

const COAST_FIELDS: NumericField<CoastInputs>[] = [
  { key: "currentAge", min: 16, max: 80 },
  { key: "retireAge", min: 17, max: 90 },
  { key: "currentSavings", min: 0, max: 1_000_000_000_000 },
  { key: "monthlyContribution", min: 0, max: 1_000_000_000 },
  { key: "annualReturn", min: 0, max: 15 },
  { key: "desiredSpending", min: 0, max: 1_000_000_000 },
  { key: "swr", min: 1, max: 10 },
];

const FI_FIELDS: NumericField<FiInputs>[] = [
  { key: "currentAge", min: 16, max: 80 },
  { key: "currentSavings", min: 0, max: 1_000_000_000_000 },
  { key: "monthlyContribution", min: 0, max: 1_000_000_000 },
  { key: "annualReturn", min: 0, max: 15 },
  { key: "desiredSpending", min: 0, max: 1_000_000_000 },
  { key: "swr", min: 1, max: 10 },
];

const LONGEVITY_FIELDS: NumericField<LongevityInputs>[] = [
  { key: "currentAge", min: 16, max: 100 },
  { key: "currentSavings", min: 0, max: 1_000_000_000_000 },
  { key: "annualWithdrawal", min: 0, max: 1_000_000_000 },
  { key: "annualReturn", min: 0, max: 15 },
  { key: "inflationRate", min: 0, max: 15 },
];

const PLAIN_NUMBER = /^-?\d+(\.\d+)?$/;

function firstParam(value: SearchParamValue): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

function parseFiniteNumber(raw: string | undefined): number | null {
  if (raw == null) return null;
  const trimmed = raw.trim();
  if (!PLAIN_NUMBER.test(trimmed)) return null;
  const value = Number(trimmed);
  if (!Number.isFinite(value)) return null;
  return value;
}

function clamp(value: number, min?: number, max?: number): number {
  let next = value;
  if (min !== undefined) next = Math.max(min, next);
  if (max !== undefined) next = Math.min(max, next);
  return next;
}

function parseFields<T extends object>(
  searchParams: SearchParams | undefined,
  defaults: T,
  fields: NumericField<T>[]
): T {
  const next = { ...defaults } as T & Record<string, number>;
  if (!searchParams) return next;

  for (const field of fields) {
    const parsed = parseFiniteNumber(firstParam(searchParams[field.key]));
    if (parsed === null) continue;
    (next as Record<string, number>)[field.key] = clamp(parsed, field.min, field.max);
  }

  return next;
}

export function parseCoastShareParams(
  searchParams: SearchParams | undefined,
  defaults: CoastInputs = DEFAULT_INPUTS
): CoastInputs {
  const parsed = parseFields(searchParams, defaults, COAST_FIELDS);
  if (parsed.retireAge <= parsed.currentAge) {
    return {
      ...parsed,
      currentAge: defaults.currentAge,
      retireAge: defaults.retireAge,
    };
  }
  return parsed;
}

export function parseFiShareParams(
  searchParams: SearchParams | undefined,
  defaults: FiInputs = DEFAULT_FI_INPUTS
): FiInputs {
  return parseFields(searchParams, defaults, FI_FIELDS);
}

export function parseLongevityShareParams(
  searchParams: SearchParams | undefined,
  defaults: LongevityInputs = DEFAULT_LONGEVITY_INPUTS
): LongevityInputs {
  // Links shared before the inflation field existed assumed fixed withdrawals.
  const isOlderLink =
    hasShareParams(searchParams, LONGEVITY_SHARE_KEYS) &&
    !hasShareParams(searchParams, ["inflationRate"]);
  return parseFields(
    searchParams,
    isOlderLink ? { ...defaults, inflationRate: 0 } : defaults,
    LONGEVITY_FIELDS
  );
}

export function serializeShareParams(values: object): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(values)) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    params.set(key, String(value));
  }
  return params.toString();
}

export function hasShareParams(searchParams: SearchParams | undefined, keys: string[]): boolean {
  if (!searchParams) return false;
  return keys.some((key) => firstParam(searchParams[key]) != null);
}

export const COAST_SHARE_KEYS = COAST_FIELDS.map((field) => field.key);
export const FI_SHARE_KEYS = FI_FIELDS.map((field) => field.key);
export const LONGEVITY_SHARE_KEYS = LONGEVITY_FIELDS.map((field) => field.key);

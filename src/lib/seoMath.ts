import {
  BaristaInputs,
  CoastInputs,
  LongevityInputs,
  LongevityResult,
  project,
  projectBarista,
  projectLongevity,
} from "@/lib/coastfire";

/** Production origin used for self-referencing canonicals and JSON-LD. */
export const CANONICAL_ORIGIN = "https://www.getcoastfire.com";

export function canonicalUrl(path: string): string {
  return `${CANONICAL_ORIGIN}${path}`;
}

export const BY_AGE_AGES = [25, 30, 35, 40, 45, 50, 55] as const;
export const BY_AGE_SPENDING = [40000, 60000, 80000, 100000] as const;
export const BY_AGE_RETURNS = [5, 6, 7] as const;

/** Homepage Coast FIRE defaults, reused as the by-age table assumptions. */
export const BY_AGE_DEFAULTS = {
  retireAge: 60,
  annualReturn: 7,
  swr: 4,
  desiredSpending: 60000,
} as const;

export const LONGEVITY_PAGE_DEFAULTS = {
  currentAge: 65,
  annualReturn: 5,
  withdrawalRate: 0.04,
} as const;

export const LONGEVITY_WITHDRAWAL_RATES = [0.03, 0.04, 0.05, 0.06] as const;
export const LONGEVITY_RETURNS = [3, 5, 7] as const;

export function coastNumberAtAge(opts: {
  currentAge: number;
  retireAge: number;
  desiredSpending: number;
  annualReturn: number;
  swr: number;
}): number {
  const inputs: CoastInputs = {
    currentAge: opts.currentAge,
    retireAge: opts.retireAge,
    currentSavings: 0,
    monthlyContribution: 0,
    annualReturn: opts.annualReturn,
    desiredSpending: opts.desiredSpending,
    swr: opts.swr,
  };
  return project(inputs).coastNumberToday;
}

export function retirementNumber(desiredSpending: number, swr: number): number {
  return project({
    currentAge: 30,
    retireAge: 60,
    currentSavings: 0,
    monthlyContribution: 0,
    annualReturn: 7,
    desiredSpending,
    swr,
  }).retirementNumber;
}

export function longevityYearsLabel(result: LongevityResult): string {
  if (result.lastsIndefinitely || result.yearsLasting === null) return "60+";
  return result.yearsLasting.toFixed(1);
}

export function longevityFor(inputs: LongevityInputs): LongevityResult {
  return projectLongevity(inputs);
}

export function longevityYears(
  currentSavings: number,
  annualWithdrawal: number,
  annualReturn: number,
  currentAge: number = LONGEVITY_PAGE_DEFAULTS.currentAge
): string {
  return longevityYearsLabel(
    projectLongevity({ currentAge, currentSavings, annualWithdrawal, annualReturn })
  );
}

export function baristaProjection(inputs: BaristaInputs) {
  return projectBarista(inputs);
}

export function formatYearsPhrase(result: LongevityResult): string {
  if (result.lastsIndefinitely || result.yearsLasting === null) {
    return "at least 60 years (the calculator's projection window)";
  }
  return `${result.yearsLasting.toFixed(1)} years`;
}

export function fmtMonthlyUSD(n: number): string {
  const rounded = Math.round(n * 100) / 100;
  if (Number.isInteger(rounded)) {
    return "$" + rounded.toLocaleString("en-US");
  }
  return (
    "$" +
    rounded.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

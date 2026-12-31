// Ported line-for-line from the coastfire-calculator.html prototype's project() function.

export interface CoastInputs {
  currentAge: number;
  retireAge: number;
  currentSavings: number;
  monthlyContribution: number;
  annualReturn: number;
  desiredSpending: number;
  swr: number;
}

export interface SeriesPoint {
  age: number;
  value: number;
}

export interface CoastResult {
  retirementNumber: number;
  coastNumberToday: number;
  coastAgeMonths: number | null;
  coastAgeYears: number | null;
  yearlyWithContributions: SeriesPoint[];
  yearlyCoastOnly: SeriesPoint[];
  coastPlan: SeriesPoint[];
  alreadyCoasting: boolean;
  yearsToRetire: number;
}

export const DEFAULT_INPUTS: CoastInputs = {
  currentAge: 30,
  retireAge: 60,
  currentSavings: 65000,
  monthlyContribution: 1200,
  annualReturn: 7,
  desiredSpending: 60000,
  swr: 4,
};

// Hard cap on simulated months (100 years). Every calculator field range keeps
// retireAge - currentAge at or under 74 years (888 months), so this never changes a
// result for in-range inputs; it only stops a near-endless loop if an out-of-range
// age (e.g. a half-typed 99999999) reaches the projection functions.
export const MAX_PROJECTION_MONTHS = 1200;

export function project(vals: CoastInputs): CoastResult {
  const {
    currentAge,
    retireAge,
    currentSavings,
    monthlyContribution,
    annualReturn,
    desiredSpending,
    swr,
  } = vals;
  const yearsToRetire = Math.max(retireAge - currentAge, 0);
  const totalMonths = Math.min(Math.round(yearsToRetire * 12), MAX_PROJECTION_MONTHS);
  const retirementNumber = swr > 0 ? desiredSpending / (swr / 100) : 0;
  const monthlyRate = Math.pow(1 + annualReturn / 100, 1 / 12) - 1;

  let balance = currentSavings;
  let coastAgeMonths: number | null = null;
  const yearlyWithContributions: SeriesPoint[] = [];
  const yearlyCoastOnly: SeriesPoint[] = [];

  // coast-only line: current savings compounding alone, no contributions
  let coastOnlyBalance = currentSavings;

  for (let m = 0; m <= totalMonths; m++) {
    const ageYears = currentAge + m / 12;
    const monthsRemaining = totalMonths - m;
    const requiredNow =
      annualReturn > -100
        ? retirementNumber / Math.pow(1 + annualReturn / 100, monthsRemaining / 12)
        : retirementNumber;

    if (coastAgeMonths === null && balance >= requiredNow) {
      coastAgeMonths = m;
    }

    if (m % 12 === 0) {
      yearlyWithContributions.push({ age: ageYears, value: balance });
      yearlyCoastOnly.push({ age: ageYears, value: coastOnlyBalance });
    }

    // The partial-year endpoint below must use the balance at retirement.
    if (m === totalMonths) break;
    balance = balance * (1 + monthlyRate) + monthlyContribution;
    coastOnlyBalance = coastOnlyBalance * (1 + monthlyRate);
  }
  // ensure final point included
  if (totalMonths % 12 !== 0) {
    yearlyWithContributions.push({ age: retireAge, value: balance });
    yearlyCoastOnly.push({ age: retireAge, value: coastOnlyBalance });
  }

  // coast plan line: contribute until coastAgeMonths, then compound only
  const coastPlan: SeriesPoint[] = [];
  if (coastAgeMonths !== null) {
    let b = currentSavings;
    for (let m = 0; m <= totalMonths; m++) {
      if (m % 12 === 0) coastPlan.push({ age: currentAge + m / 12, value: b });
      if (m === totalMonths) break;
      if (m < coastAgeMonths) {
        b = b * (1 + monthlyRate) + monthlyContribution;
      } else {
        b = b * (1 + monthlyRate);
      }
    }
    if (totalMonths % 12 !== 0) coastPlan.push({ age: retireAge, value: b });
  }

  const coastNumberToday =
    annualReturn > -100
      ? retirementNumber / Math.pow(1 + annualReturn / 100, yearsToRetire)
      : retirementNumber;

  return {
    retirementNumber,
    coastNumberToday,
    coastAgeMonths,
    coastAgeYears: coastAgeMonths !== null ? currentAge + coastAgeMonths / 12 : null,
    yearlyWithContributions,
    yearlyCoastOnly,
    coastPlan,
    alreadyCoasting: currentSavings >= coastNumberToday,
    yearsToRetire,
  };
}

export interface FiInputs {
  currentAge: number;
  currentSavings: number;
  monthlyContribution: number;
  annualReturn: number;
  desiredSpending: number;
  swr: number;
}

export interface FiResult {
  retirementNumber: number;
  fiAgeYears: number | null;
  yearsToFI: number | null;
  series: SeriesPoint[];
  alreadyFI: boolean;
}

export const DEFAULT_FI_INPUTS: FiInputs = {
  currentAge: 30,
  currentSavings: 65000,
  monthlyContribution: 1800,
  annualReturn: 7,
  desiredSpending: 60000,
  swr: 4,
};

const FI_MAX_YEARS = 60;

// Answers a different question than project(): not "what do I need today to
// coast," but "at my current savings rate, when do I hit full FI?" — no
// target retirement age input, since the age is the output here.
export function projectFI(vals: FiInputs): FiResult {
  const { currentAge, currentSavings, monthlyContribution, annualReturn, desiredSpending, swr } = vals;
  const retirementNumber = swr > 0 ? desiredSpending / (swr / 100) : 0;
  const monthlyRate = Math.pow(1 + annualReturn / 100, 1 / 12) - 1;
  const maxMonths = FI_MAX_YEARS * 12;

  const alreadyFI = currentSavings >= retirementNumber;
  let balance = currentSavings;
  let fiMonth: number | null = alreadyFI ? 0 : null;
  const series: SeriesPoint[] = [{ age: currentAge, value: balance }];

  for (let m = 1; m <= maxMonths; m++) {
    balance = balance * (1 + monthlyRate) + monthlyContribution;
    if (fiMonth === null && balance >= retirementNumber) {
      fiMonth = m;
    }
    if (m % 12 === 0) {
      series.push({ age: currentAge + m / 12, value: balance });
      if (fiMonth !== null) break;
    }
  }

  return {
    retirementNumber,
    fiAgeYears: fiMonth !== null ? currentAge + fiMonth / 12 : null,
    yearsToFI: fiMonth !== null ? fiMonth / 12 : null,
    series,
    alreadyFI,
  };
}

export interface LongevityInputs {
  currentAge: number;
  currentSavings: number;
  annualWithdrawal: number;
  annualReturn: number;
  // Absent on scenarios saved before this field existed; treated as 0 (fixed withdrawals).
  inflationRate?: number;
}

export interface LongevityResult {
  yearsLasting: number | null;
  ageMoneyRunsOut: number | null;
  series: SeriesPoint[];
  lastsIndefinitely: boolean;
}

export const DEFAULT_LONGEVITY_INPUTS: LongevityInputs = {
  currentAge: 60,
  currentSavings: 1000000,
  annualWithdrawal: 45000,
  annualReturn: 5,
  inflationRate: 3,
};

const LONGEVITY_MAX_YEARS = 60;

// The inverse question from projectFI(): given a starting balance and a
// withdrawal, how long does it last (rather than how long to reach a target)?
export function projectLongevity(vals: LongevityInputs): LongevityResult {
  const { currentAge, currentSavings, annualWithdrawal, annualReturn, inflationRate = 0 } = vals;
  const monthlyRate = Math.pow(1 + annualReturn / 100, 1 / 12) - 1;
  const inflationFactor = 1 + inflationRate / 100;
  let monthlyWithdrawal = annualWithdrawal / 12;
  const maxMonths = LONGEVITY_MAX_YEARS * 12;

  let balance = currentSavings;
  let depletionMonth: number | null = balance <= 0 ? 0 : null;
  let keepsPaceWithWithdrawals = annualWithdrawal <= 0;
  const series: SeriesPoint[] = [{ age: currentAge, value: balance }];

  for (let m = 1; m <= maxMonths; m++) {
    // At zero growth, repeated subtraction can leave a tiny balance for an extra month.
    balance = annualReturn === 0 && inflationRate === 0
      ? currentSavings - (annualWithdrawal * m) / 12
      : balance * (1 + monthlyRate) - monthlyWithdrawal;
    if (balance <= 0 && depletionMonth === null) {
      depletionMonth = m;
      balance = 0;
    }
    // Every year repeats the same proportions, so a balance that holds its inflation-adjusted
    // value through year one holds it forever, and one that slips keeps slipping.
    if (m === 12 && balance / inflationFactor >= currentSavings) keepsPaceWithWithdrawals = true;
    if (m % 12 === 0) {
      monthlyWithdrawal *= inflationFactor;
      series.push({ age: currentAge + m / 12, value: Math.max(balance, 0) });
      if (depletionMonth !== null) break;
    }
  }

  return {
    yearsLasting: depletionMonth !== null ? depletionMonth / 12 : null,
    ageMoneyRunsOut: depletionMonth !== null ? currentAge + depletionMonth / 12 : null,
    series,
    lastsIndefinitely: depletionMonth === null && keepsPaceWithWithdrawals,
  };
}

export interface BaristaInputs {
  currentAge: number;
  retireAge: number;
  currentSavings: number;
  annualWithdrawal: number;
  annualReturn: number;
  desiredSpending: number;
  swr: number;
}

export interface BaristaResult {
  retirementNumber: number;
  projectedBalanceAtRetirement: number;
  meetsTarget: boolean;
  series: SeriesPoint[];
  depletesBeforeRetirement: boolean;
  depletionAge: number | null;
}

export const DEFAULT_BARISTA_INPUTS: BaristaInputs = {
  currentAge: 35,
  retireAge: 60,
  currentSavings: 300000,
  annualWithdrawal: 15000,
  annualReturn: 7,
  desiredSpending: 60000,
  swr: 4,
};

// A distinct question from both project() and projectLongevity(): you're not
// contributing anymore, but you're not living off savings entirely either —
// part-time ("barista") income covers most expenses, and you withdraw only
// the gap each year. Does the balance still hit your full retirement number
// by a fixed target age, and does it survive that long at all?
export function projectBarista(vals: BaristaInputs): BaristaResult {
  const { currentAge, retireAge, currentSavings, annualWithdrawal, annualReturn, desiredSpending, swr } =
    vals;
  const retirementNumber = swr > 0 ? desiredSpending / (swr / 100) : 0;
  const yearsToRetire = Math.max(retireAge - currentAge, 0);
  const totalMonths = Math.min(Math.round(yearsToRetire * 12), MAX_PROJECTION_MONTHS);
  const monthlyRate = Math.pow(1 + annualReturn / 100, 1 / 12) - 1;
  const monthlyWithdrawal = annualWithdrawal / 12;

  let balance = currentSavings;
  let depletionMonth: number | null = balance <= 0 ? 0 : null;
  const series: SeriesPoint[] = [{ age: currentAge, value: balance }];

  for (let m = 1; m <= totalMonths; m++) {
    balance = annualReturn === 0
      ? currentSavings - (annualWithdrawal * m) / 12
      : balance * (1 + monthlyRate) - monthlyWithdrawal;
    if (balance <= 0 && depletionMonth === null) {
      depletionMonth = m;
      balance = 0;
    }
    if (m % 12 === 0 || m === totalMonths) {
      series.push({ age: currentAge + m / 12, value: Math.max(balance, 0) });
    }
  }

  return {
    retirementNumber,
    projectedBalanceAtRetirement: Math.max(balance, 0),
    meetsTarget: balance >= retirementNumber,
    series,
    depletesBeforeRetirement: depletionMonth !== null && depletionMonth < totalMonths,
    depletionAge: depletionMonth !== null ? currentAge + depletionMonth / 12 : null,
  };
}

export const fmtUSD = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

export const fmtUSDShort = (n: number) => {
  if (n >= 1e6) return "$" + (n / 1e6).toFixed(2) + "M";
  if (n >= 1e3) return "$" + Math.round(n / 1e3) + "k";
  return "$" + Math.round(n);
};

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { DEFAULT_LONGEVITY_INPUTS, LongevityInputs, projectLongevity } from "@/lib/coastfire";
import { drawLongevityChart } from "@/lib/chart";
import { ScenarioRow } from "@/lib/types";
import { useScenarioSave } from "@/lib/useScenarioSave";
import { ScenarioSaveRow, SavedScenariosList } from "@/components/ScenarioSaveBlock";
import { formatHeadline } from "@/lib/scenarioDisplay";
import { useShareableUrl } from "@/lib/useShareableUrl";
import ShareLinkButton from "@/components/ShareLinkButton";
import CalculatorNumberField from "@/components/CalculatorNumberField";

const FIELD_DEFS: {
  key: keyof LongevityInputs;
  label: string;
  prefix?: string;
  suffix?: string;
  min?: number;
  max?: number;
  step?: number;
}[] = [
  { key: "currentAge", label: "Current age", min: 16, max: 100 },
  { key: "currentSavings", label: "Current invested savings", prefix: "$", min: 0, step: 1000 },
  { key: "annualWithdrawal", label: "Annual withdrawal / spending", prefix: "$", min: 0, step: 1000 },
  { key: "annualReturn", label: "Expected annual return", suffix: "%", min: 0, max: 15, step: 0.1 },
  { key: "inflationRate", label: "Yearly increase in spending (inflation)", suffix: "%", min: 0, max: 15, step: 0.1 },
];

export default function LongevityCalculator({
  initialInputs = DEFAULT_LONGEVITY_INPUTS,
  isSignedIn = false,
  showSaveExplainer = false,
}: {
  initialInputs?: LongevityInputs;
  isSignedIn?: boolean;
  showSaveExplainer?: boolean;
}) {
  const [vals, setVals] = useState<LongevityInputs>(initialInputs);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const result = useMemo(() => projectLongevity(vals), [vals]);
  const inflationRate = vals.inflationRate ?? 0;
  useShareableUrl(vals);

  const {
    scenarioName,
    setScenarioName,
    saveState,
    saveError,
    saved,
    loadingSaved,
    handleSave,
    handleDelete,
  } = useScenarioSave({
    calculatorType: "longevity",
    isSignedIn,
    inputs: vals,
    headlineValue: result.ageMoneyRunsOut,
  });

  useEffect(() => {
    if (canvasRef.current) drawLongevityChart(canvasRef.current, result, vals.currentAge);
    const onResize = () => {
      if (canvasRef.current) drawLongevityChart(canvasRef.current, result, vals.currentAge);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [result, vals.currentAge]);

  function handleLoad(scenario: ScenarioRow) {
    setVals(scenario.inputs as LongevityInputs);
    setScenarioName(scenario.name);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  let statusClass = "pending";
  let statusText = "Calculating";
  let statusCopy: React.ReactNode = null;

  if (result.lastsIndefinitely) {
    statusClass = "reached";
    statusText = "Lasts indefinitely";
    statusCopy = (
      <>
        {inflationRate > 0
          ? "At these numbers, growth covers your withdrawals even as they rise with inflation, so your balance doesn’t run out."
          : "At these numbers, growth covers your withdrawals, so your balance doesn’t run out. This assumes your spending never rises. Enter an inflation rate to see a more realistic result."}
      </>
    );
  } else if (result.ageMoneyRunsOut === null) {
    statusText = "Lasts 60+ years, not forever";
    statusCopy = (
      <>
        Your savings last longer than the 60 years this calculator projects, but growth
        doesn&apos;t fully keep up with your withdrawals, so they would eventually run out.
      </>
    );
  } else {
    statusText = "Runs out";
    statusCopy = (
      <>
        {inflationRate > 0
          ? `If your spending rises ${inflationRate}% a year, your savings`
          : "At this withdrawal rate, your savings"} run out around age{" "}
        <strong>{result.ageMoneyRunsOut.toFixed(1)}</strong> — about{" "}
        <strong>{result.yearsLasting!.toFixed(1)} years</strong> from now.
      </>
    );
  }

  return (
    <div className="wrap">
      <div className="grid">
        <div className="panel">
          <div className="section-title">Your numbers</div>
          <p className="section-sub">Adjust anything — results update as you go.</p>

          {FIELD_DEFS.map((field) => (
            <CalculatorNumberField
              key={field.key}
              id={`lv-${field.key}`}
              label={field.label}
              value={vals[field.key] ?? 0}
              prefix={field.prefix}
              suffix={field.suffix}
              min={field.min}
              max={field.max}
              step={field.step}
              onValueChange={(value) => setVals((prev) => ({ ...prev, [field.key]: value }))}
            />
          ))}
        </div>

        <div className="results-panel">
          <div className={`status-badge ${statusClass}`}>
            <span className="status-dot"></span>
            <span>{statusText}</span>
          </div>
          <div className="big-number">
            {result.ageMoneyRunsOut === null ? "60+ yrs" : result.ageMoneyRunsOut.toFixed(1)}
          </div>
          <div className="big-number-label">
            {result.ageMoneyRunsOut === null ? "your money lasts at least this long" : "the age your money runs out"}
          </div>
          <div className="status-copy">{statusCopy}</div>

          <canvas
            ref={canvasRef}
            width={600}
            height={260}
            role="img"
            aria-label="Chart showing your projected savings balance over time as you withdraw from it in retirement"
          ></canvas>
          <div className="legend">
            <div className="legend-item">
              <span className="legend-swatch" style={{ background: "var(--gold)" }}></span>
              Projected balance
            </div>
          </div>

          <ShareLinkButton values={vals} />

          <ScenarioSaveRow
            isSignedIn={isSignedIn}
            scenarioName={scenarioName}
            setScenarioName={setScenarioName}
            saveState={saveState}
            saveError={saveError}
            onSave={handleSave}
            saveExplainer={showSaveExplainer ? "longevity" : undefined}
          />
        </div>
      </div>

      <SavedScenariosList
        isSignedIn={isSignedIn}
        saved={saved}
        loadingSaved={loadingSaved}
        formatMeta={formatHeadline}
        onLoad={handleLoad}
        onDelete={handleDelete}
      />

      <p className="foot-note">
        Estimates only, based on a constant annual return and constant inflation — real markets don&apos;t
        move in a straight line. Not financial advice.
      </p>
    </div>
  );
}

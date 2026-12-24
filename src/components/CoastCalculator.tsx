"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { CoastInputs, DEFAULT_INPUTS, fmtUSD, project } from "@/lib/coastfire";
import { drawChart } from "@/lib/chart";
import { ScenarioRow } from "@/lib/types";
import { useScenarioSave } from "@/lib/useScenarioSave";
import { ScenarioSaveRow, SavedScenariosList } from "@/components/ScenarioSaveBlock";
import { formatHeadline } from "@/lib/scenarioDisplay";
import { useShareableUrl } from "@/lib/useShareableUrl";
import ShareLinkButton from "@/components/ShareLinkButton";
import CalculatorNumberField from "@/components/CalculatorNumberField";

const FIELD_DEFS: {
  key: keyof CoastInputs;
  label: string;
  prefix?: string;
  suffix?: string;
  min?: number;
  max?: number;
  step?: number;
}[] = [
  { key: "currentAge", label: "Current age", min: 16, max: 80 },
  { key: "retireAge", label: "Target retirement age", min: 17, max: 90 },
  { key: "currentSavings", label: "Current invested savings", prefix: "$", min: 0, step: 1000 },
  { key: "monthlyContribution", label: "Monthly contribution", prefix: "$", min: 0, step: 50 },
  { key: "annualReturn", label: "Expected annual return", suffix: "%", min: 0, max: 15, step: 0.1 },
  { key: "desiredSpending", label: "Desired annual spending in retirement", prefix: "$", min: 0, step: 1000 },
  { key: "swr", label: "Safe withdrawal rate", suffix: "%", min: 1, max: 10, step: 0.1 },
];

export default function CoastCalculator({
  initialInputs = DEFAULT_INPUTS,
  isSignedIn = false,
  embed = false,
  showSaveExplainer = false,
}: {
  initialInputs?: CoastInputs;
  isSignedIn?: boolean;
  embed?: boolean;
  showSaveExplainer?: boolean;
}) {
  const [vals, setVals] = useState<CoastInputs>(initialInputs);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const result = useMemo(() => project(vals), [vals]);
  useShareableUrl(vals, !embed);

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
    calculatorType: "coast",
    isSignedIn,
    inputs: vals,
    headlineValue: result.coastNumberToday,
  });

  useEffect(() => {
    if (canvasRef.current) drawChart(canvasRef.current, result, vals);
    const onResize = () => {
      if (canvasRef.current) drawChart(canvasRef.current, result, vals);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [result, vals]);

  function handleLoad(scenario: ScenarioRow) {
    setVals(scenario.inputs as CoastInputs);
    setScenarioName(scenario.name);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  let statusClass = "pending";
  let statusText = "Calculating";
  let statusCopy: React.ReactNode = null;

  if (result.alreadyCoasting) {
    statusClass = "reached";
    statusText = "Coast FIRE reached";
    const projectedAtRetirement = result.yearlyCoastOnly.length
      ? result.yearlyCoastOnly[result.yearlyCoastOnly.length - 1].value
      : vals.currentSavings;
    statusCopy = (
      <>
        You already have more than your coast number. If you stopped contributing today, you&apos;d
        have roughly <strong>{fmtUSD(projectedAtRetirement)}</strong> by age {vals.retireAge} — above
        your <strong>{fmtUSD(result.retirementNumber)}</strong> target.
      </>
    );
  } else if (result.coastAgeYears !== null) {
    statusClass = "pending";
    statusText = "On track to coast";
    const yearsAway = (result.coastAgeYears - vals.currentAge).toFixed(1);
    statusCopy = (
      <>
        At this contribution rate, you&apos;ll reach your coast number around age{" "}
        <strong>{result.coastAgeYears.toFixed(1)}</strong> — about {yearsAway} years from now. After
        that, growth alone can carry you to <strong>{fmtUSD(result.retirementNumber)}</strong> by{" "}
        {vals.retireAge}.
      </>
    );
  } else {
    statusClass = "pending";
    statusText = "No early coast point yet";
    statusCopy = (
      <>
        At this rate, you&apos;d be contributing all the way to age {vals.retireAge} with no early
        coast point. Increasing contributions or return, or pushing retirement age out, will surface
        one.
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
            <Fragment key={field.key}>
              <CalculatorNumberField
                id={field.key}
                label={field.label}
                value={vals[field.key]}
                prefix={field.prefix}
                suffix={field.suffix}
                min={field.min}
                max={field.max}
                step={field.step}
                onValueChange={(value) => setVals((prev) => ({ ...prev, [field.key]: value }))}
              />
              {field.key === "annualReturn" && (
                <p className="section-sub">
                  For today’s dollars, use a return after inflation and enter spending in today’s dollars.
                  For example, 7% growth with 3% inflation gives about 3.9% real growth
                  (1.07 ÷ 1.03 − 1). The calculator does not subtract inflation for you.
                </p>
              )}
            </Fragment>
          ))}
        </div>

        <div className="results-panel">
          <div className={`status-badge ${statusClass}`}>
            <span className="status-dot"></span>
            <span>{statusText}</span>
          </div>
          <div className="big-number">{fmtUSD(result.coastNumberToday)}</div>
          <div className="big-number-label">what you need invested today to coast the rest of the way</div>
          <div className="status-copy">{statusCopy}</div>

          <canvas
            ref={canvasRef}
            width={600}
            height={260}
            role="img"
            aria-label="Chart comparing your projected savings if you keep contributing versus if you coast, against your retirement target"
          ></canvas>
          <div className="legend">
            <div className="legend-item">
              <span className="legend-swatch" style={{ background: "var(--teal)" }}></span>
              Keep contributing
            </div>
            <div className="legend-item">
              <span className="legend-swatch" style={{ background: "var(--gold)" }}></span>
              Coast plan
            </div>
            <div className="legend-item">
              <span
                className="legend-swatch"
                style={{ background: "var(--text-muted)", borderTop: "2px dashed var(--text-muted)", height: 0 }}
              ></span>
              Retirement target
            </div>
          </div>

          {!embed && <ShareLinkButton values={vals} />}

          {!embed && (
            <ScenarioSaveRow
              isSignedIn={isSignedIn}
              scenarioName={scenarioName}
              setScenarioName={setScenarioName}
              saveState={saveState}
              saveError={saveError}
              onSave={handleSave}
              saveExplainer={showSaveExplainer ? "coast" : undefined}
            />
          )}
        </div>
      </div>

      {!embed && (
        <SavedScenariosList
          isSignedIn={isSignedIn}
          saved={saved}
          loadingSaved={loadingSaved}
          formatMeta={formatHeadline}
          onLoad={handleLoad}
          onDelete={handleDelete}
        />
      )}

      <p className="foot-note">
        Estimates only, based on a constant annual return and constant contributions — real markets
        don&apos;t move in a straight line. Not financial advice.
      </p>
    </div>
  );
}

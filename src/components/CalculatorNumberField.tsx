"use client";

import { useEffect, useRef, useState } from "react";
import { clampField, isSafeCalculatorValue, parseFieldNumber } from "@/lib/fieldInput";

export default function CalculatorNumberField({
  id,
  label,
  value,
  prefix,
  suffix,
  min,
  max,
  step,
  onValueChange,
}: {
  id: string;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  min?: number;
  max?: number;
  step?: number;
  onValueChange: (value: number) => void;
}) {
  const [draft, setDraft] = useState(String(value));
  const focusedRef = useRef(false);

  useEffect(() => {
    if (!focusedRef.current) setDraft(String(value));
  }, [value]);

  function commit(raw: string) {
    const parsed = parseFieldNumber(raw);
    const next = clampField(parsed === null ? value : parsed, min, max);
    onValueChange(next);
    setDraft(String(next));
  }

  const input = (
    <input
      type="number"
      id={id}
      className={prefix ? "has-prefix" : suffix ? "has-suffix" : undefined}
      value={draft}
      min={min}
      max={max}
      step={step}
      onFocus={() => {
        focusedRef.current = true;
      }}
      onChange={(e) => {
        const raw = e.target.value;
        setDraft(raw);
        const parsed = parseFieldNumber(raw);
        if (parsed !== null && isSafeCalculatorValue(parsed)) {
          onValueChange(parsed);
        }
      }}
      onBlur={(e) => {
        focusedRef.current = false;
        commit(e.target.value);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          e.currentTarget.blur();
        }
      }}
    />
  );

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {prefix || suffix ? (
        <div className="input-row">
          {prefix && <span className="prefix">{prefix}</span>}
          {input}
          {suffix && <span className="suffix">{suffix}</span>}
        </div>
      ) : (
        input
      )}
    </div>
  );
}

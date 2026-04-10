"use client";

import React from "react";
import SliderInput from "./SliderInput";

interface RateEstimateInputProps {
  value: number; // 현재 금리 값
  autoValue: number; // 자동 추산된 기준 금리 값
  isManual: boolean; // 수동 모드 여부 (value !== 6.0 등)
  estimateSource: string; // 추산 근거 텍스트 (예: "Fixed + 1.0%")
  onChange: (val: number) => void;
  onReset: () => void; // 자동 추산 값으로 리셋하는 함수
}

export default function RateEstimateInput({
  value,
  autoValue,
  isManual,
  estimateSource,
  onChange,
  onReset,
}: RateEstimateInputProps) {
  return (
    <div className="space-y-3 p-5 bg-[var(--bg-main)] rounded-2xl border border-[var(--border)]">
      <div className="flex flex-col gap-1">
        <div className="flex justify-between items-start">
          <label className="text-[11px] font-black uppercase tracking-wider text-[var(--text-sub)]">
            Auto-estimated rate after adjustment {!isManual ? "✨" : ""}
          </label>

          <div className="text-[10px] font-bold text-gray-600">
            You can check the latest rates by searching for Bankrate or Yahoo
            Finance online.
          </div>
        </div>

        <p className="text-[10px] text-[var(--text-sub)] opacity-60">
          Based on typical market behavior: {estimateSource}
        </p>
      </div>

      <div className="relative pt-4">
        {isManual && (
          <>
            <button
              onClick={onReset}
              className="absolute top-0 left-0 text-[10px] font-bold text-[var(--accent-blue)] hover:underline flex items-center gap-1 transition-all"
            >
              🔄 Reset to Auto-Estimate
            </button>

            <div className="absolute -top-6 right-0 animate-bounce">
              <span className="text-[9px] font-bold text-orange-400 bg-orange-400/10 border border-orange-400/20 px-2 py-0.5 rounded-full">
                ⚠️ Manual Mode: Auto-update disabled
              </span>
            </div>
          </>
        )}

        <SliderInput
          label=""
          className={isManual ? "border-orange-500/30 bg-orange-500/5" : ""}
          tooltip={
            !isManual
              ? `Auto-estimated: ${autoValue.toFixed(2)}%`
              : "Manual adjustment active"
          }
          value={value}
          onChange={onChange}
          min={1}
          max={20}
          step={0.1}
          isRate
        />
      </div>

      <div className="text-[10px] text-[var(--text-sub)] opacity-70 italic">
        {!isManual ? (
          <p>💡 Using lower of (Fixed+1.0% or ARM+2.5%) as a reference.</p>
        ) : (
          <p>✅ Manual mode: Simulation reflects your custom interest rate.</p>
        )}
      </div>
    </div>
  );
}

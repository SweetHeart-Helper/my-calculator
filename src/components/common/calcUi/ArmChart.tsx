"use client";
import React from "react";

interface ArmChartProps {
  fixedSum: number;
  armSum: number;
  fixedPayment: number;
  armInitialPayment: number;
  breakEvenRaw: number | null; // ✅ null 허용 (Never 상태 판단용)
  breakEvenText: string; // ✅ 실제 표시될 텍스트 (예: "4 years")
}

export default function ArmChart({
  fixedSum,
  armSum,
  fixedPayment,
  armInitialPayment,
  breakEvenRaw,
  breakEvenText,
}: ArmChartProps) {
  const maxInitial = Math.max(armInitialPayment, fixedPayment);
  const maxSeven = Math.max(armSum, fixedSum);

  const initialDiff = Math.round(Math.abs(armInitialPayment - fixedPayment));
  const sevenDiff = Math.round(Math.abs(fixedSum - armSum));

  const COLORS = {
    ARM: "bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.6)]",
    FIXED: "bg-orange-500 shadow-[0_0_12px_rgba(249,115,22,0.6)]",
  };

  const VerticalBar = ({
    label,
    value,
    max,
    type,
  }: {
    label: string;
    value: number;
    max: number;
    type: "ARM" | "FIXED";
  }) => {
    const height = (value / max) * 100;
    const isArm = type === "ARM";

    return (
      <div className="flex flex-col items-center gap-2 w-full">
        <div
          className={`text-sm font-bold ${isArm ? "text-blue-400" : "text-orange-400"}`}
        >
          {label}
        </div>
        <div className="w-16 h-40 bg-gray-900 border border-gray-800 rounded relative flex items-end overflow-hidden">
          <div
            className={`w-full transition-all duration-700 rounded ${isArm ? COLORS.ARM : COLORS.FIXED}`}
            style={{ height: `${height}%` }}
          />
        </div>
        <div className="text-sm font-mono text-white font-bold">
          ${Math.round(value).toLocaleString()}
        </div>
      </div>
    );
  };

  // ✅ 상태 분리 (Never 체크 로직)
  // breakEvenRaw가 null이거나 Infinity면 역전 지점이 없는 것으로 판단
  const isNever = breakEvenRaw === null || breakEvenRaw === Infinity;

  return (
    <div className="text-white p-8 space-y-12 w-full mx-auto border-gray-800">
      {/* 1. Initial Monthly Payment 섹션 */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold text-center text-gray-300">
          Initial Monthly Payment
        </h2>
        <div className="flex justify-center gap-10">
          <VerticalBar
            label="ARM"
            value={armInitialPayment}
            max={maxInitial}
            type="ARM"
          />
          <VerticalBar
            label="Fixed"
            value={fixedPayment}
            max={maxInitial}
            type="FIXED"
          />
        </div>
        <p className="text-center text-sm text-gray-400 italic">
          {armInitialPayment > fixedPayment
            ? `ARM is $${initialDiff.toLocaleString()}/mo more expensive initially`
            : `ARM is $${initialDiff.toLocaleString()}/mo cheaper initially`}
        </p>
      </section>

      {/* 2. 7-Year Total Cost 섹션 */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold text-center text-gray-300">
          7-Year Total Cost
        </h2>
        <div className="flex justify-center gap-10">
          <VerticalBar label="ARM" value={armSum} max={maxSeven} type="ARM" />
          <VerticalBar
            label="Fixed"
            value={fixedSum}
            max={maxSeven}
            type="FIXED"
          />
        </div>
        <p
          className={`text-center font-bold ${armSum < fixedSum ? "text-blue-400" : "text-orange-400"}`}
        >
          {armSum < fixedSum
            ? `You save $${sevenDiff.toLocaleString()} with ARM over 7 years`
            : `Fixed-rate saves you $${sevenDiff.toLocaleString()} over 7 years`}
        </p>
      </section>

      {/* 3. Break-even Analysis 섹션 */}
      <section className="text-center space-y-3 pt-8 border-t border-gray-800">
        <h2 className="text-xl font-semibold text-gray-300">
          Break-even Analysis
        </h2>

        {/* ✅ isNever 상태를 통해 조건부 렌더링 */}
        {isNever ? (
          <>
            <p className="text-2xl font-bold text-white">
              Point of Overlap: <span className="text-yellow-400">Never</span>
            </p>
            <p className="text-gray-400 text-sm px-4">
              {armInitialPayment >= fixedPayment
                ? "ARM is more expensive. Fixed remains cheaper for the entire loan term."
                : "ARM remains cheaper for the entire loan term."}
            </p>
          </>
        ) : (
          <>
            <p className="text-2xl font-bold text-white">
              Point of Overlap:{" "}
              <span className="text-yellow-400">{breakEvenText}</span>
            </p>
            <p className="text-gray-400 text-sm">
              After {breakEvenText}, Fixed becomes cheaper.
            </p>
          </>
        )}

        <p className="text-[10px] text-gray-500 italic mt-2">
          * Based on current simulation parameters and assumed future rates.
        </p>
      </section>
    </div>
  );
}

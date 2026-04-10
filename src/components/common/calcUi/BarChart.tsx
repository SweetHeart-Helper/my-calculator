"use client";

import React from "react";

type BarItem = {
  label: string;
  value: number;
  color: string; // "bg-blue-500", "bg-emerald-500" 등 고유 색상 유지
};

interface BarChartProps {
  title?: string;
  maxValue: number;
  data: BarItem[];
  unit?: string;
}

export default function BarChart({
  title,
  maxValue,
  data,
  unit = "$",
}: BarChartProps) {
  const safeMax = maxValue <= 0 ? 1 : maxValue;

  return (
    /* 1. 배경 및 테두리: 다크/라이트 모드에 따라 자동 반전 */
    <div className="w-full p-6 rounded-[32px] border border-[var(--border)] bg-[var(--bg-card)] flex flex-col shadow-sm">
      {title && (
        /* 2. 제목: 10px 고정 / 다크모드 시 밝은색, 라이트모드 시 어두운색 */
        <h3 className="text-[10px] font-black uppercase tracking-widest text-[var(--text-main)] opacity-40 mb-8 text-center leading-none">
          {title}
        </h3>
      )}

      <div className="flex items-end gap-6 h-48 px-2 relative">
        {/* 가이드 라인 (배경에 따라 은은하게 조절) */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-7">
          <div className="border-t border-gray-500/10 w-full" />
          <div className="border-t border-gray-500/10 w-full" />
          <div className="border-t border-gray-500/10 w-full" />
        </div>

        {data.map((item) => {
          const rawHeight = (item.value / safeMax) * 100;
          const heightPercent = parseFloat(rawHeight.toFixed(1));

          return (
            <div
              key={item.label}
              className="flex-1 flex flex-col items-center h-full justify-end z-10"
            >
              {/* 3. 상단 수치: 13px 고정 / 모드에 따라 글씨색 자동 변경 */}
              <span className="mb-2 text-[13px] font-black text-[var(--text-main)] opacity-90 text-center whitespace-nowrap tabular-nums leading-none">
                {unit === "$"
                  ? `$${Math.round(item.value).toLocaleString()}`
                  : unit === "Yrs" || item.label.includes("Time")
                    ? (() => {
                        const y = Math.floor(item.value);
                        const m = Math.round((item.value % 1) * 12);
                        return `${y}y ${m}m`;
                      })()
                    : `${item.value.toFixed(1)}${unit}`}
              </span>

              {/* 4. 막대 (바 색깔): 파란색/연두색 고유 컬러 유지 */}
              <div className="w-full h-full flex items-end justify-center min-h-[4px]">
                <div
                  className={`w-full max-w-[40px] rounded-t-xl ${item.color} transition-all duration-700 ease-out shadow-sm`}
                  style={{ height: `${Math.max(heightPercent, 2)}%` }}
                />
              </div>

              {/* 5. 하단 라벨: 9px 고정 / 모드에 따라 글씨색 자동 변경 */}
              <span className="mt-3 text-[9px] font-black uppercase tracking-tight text-[var(--text-main)] opacity-40 leading-none">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

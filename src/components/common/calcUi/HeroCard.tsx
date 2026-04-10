"use client";

import React, { useState } from "react";

interface HeroCardProps {
  label: string;
  value: string;
  winner?: "ARM" | "FIXED" | null;
  tooltip?: string;
}

export default function HeroCard({
  label,
  value,
  winner,
  tooltip,
}: HeroCardProps) {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border)] shadow-sm flex flex-col relative">
      {winner && (
        <div
          className={`absolute top-2 right-2 px-3 py-1 rounded-full text-[10px] font-black uppercase border ${
            winner === "ARM"
              ? "bg-blue-500/10 text-[var(--accent-blue)] border-[var(--accent-blue)]/20"
              : "bg-orange-500/10 text-[var(--accent-orange)] border-[var(--accent-orange)]/20"
          }`}
        >
          {winner}
        </div>
      )}
      <div className="text-[var(--text-sub)] py-4 px-4 text-[11px] font-black uppercase border-b border-[var(--border)]/50 flex items-center gap-2">
        {label}
        {tooltip && (
          <div className="relative inline-flex items-center">
            <button
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
              className="w-[14px] h-[14px] flex items-center justify-center rounded-full border-[1.2px] border-[var(--text-sub)] opacity-40"
            >
              <span className="text-[9px] font-bold">?</span>
            </button>
            {showTooltip && (
              <div className="absolute bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 w-[180px] p-3 bg-gray-900 text-white text-[10px] rounded-xl z-[100] shadow-2xl text-center">
                {/* text-center를 추가해 가독성을 높였습니다 */}
                <span className="block leading-relaxed whitespace-normal">
                  {tooltip}
                </span>
                {/* 화살표를 정중앙으로 배치 */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-gray-900" />
              </div>
            )}
          </div>
        )}
      </div>
      <div className="py-8 px-4 text-center text-[32px] font-black text-[var(--text-main)] tracking-tighter leading-none">
        {value}
      </div>
    </div>
  );
}

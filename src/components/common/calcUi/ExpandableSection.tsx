"use client";

import React, { ReactNode } from "react";

interface ExpandableSectionProps {
  isExpanded: boolean;
  onToggle: () => void;
  title: string; // 버튼에 표시될 메인 텍스트 (예: "Details")
  summary?: string; // 접혀있을 때 옆에 표시될 요약 문구
  children: ReactNode; // 펼쳐졌을 때 보여줄 내용
}

export default function ExpandableSection({
  isExpanded,
  onToggle,
  title,
  summary,
  children,
}: ExpandableSectionProps) {
  return (
    <div className="flex flex-col gap-4">
      {/* 상세 설정 토글 버튼 */}
      <div className="pt-4 border-t border-[var(--border)]/50">
        <button
          onClick={onToggle}
          className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-[var(--accent-blue)] hover:opacity-80 transition-all"
        >
          <span>{isExpanded ? `▲ Hide ${title}` : `▼ More ${title}`}</span>
          {!isExpanded && summary && (
            <span className="normal-case font-bold text-[var(--text-main)] opacity-90 ml-2 bg-[var(--bg-main)] px-2 py-0.5 rounded-md border border-[var(--border)]">
              ({summary})
            </span>
          )}
        </button>
      </div>

      {/* 추가 입력 영역 */}
      {isExpanded && (
        <div className="space-y-6 pt-4 animate-in fade-in slide-in-from-top-2 duration-300">
          {children}
        </div>
      )}
    </div>
  );
}

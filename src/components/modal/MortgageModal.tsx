"use client";

import React, { useState } from "react";

export default function MortgageModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col items-start gap-4">
      {/* 📝 가이드 호출 버튼 */}
      <div className="relative group flex items-center gap-3">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-2xl hover:scale-110 transition-all cursor-pointer p-2 bg-[#E3DDCF] rounded-full shadow-md border-2 border-[#577187] flex items-center justify-center z-10"
        >
          {isOpen ? "✕" : "📝"}
        </button>

        {!isOpen && (
          <span className="px-3 py-1 bg-[#577187] text-white text-sm rounded-md shadow-sm animate-pulse font-medium">
            Calculator User Guide
          </span>
        )}
      </div>

      {/* 📘 가이드 모달 본체 */}

      {isOpen && (
        <div className="relative w-full max-w-md bg-[var(--bg-card)] border-2 border-[var(--border)] rounded-[2.5rem] p-8 shadow-xl animate-in fade-in zoom-in duration-200">
          {/* 우측 상단 닫기 버튼 */}
          <button
            onClick={(e) => {
              e.stopPropagation(); // 클릭 이벤트가 부모로 퍼지는 것 방지
              setIsOpen(false);
            }}
            className="absolute top-4 right-6 text-[var(--text-main)] hover:scale-125 transition-all font-bold text-2xl opacity-80 hover:opacity-100 z-50 p-2 cursor-pointer"
            aria-label="Close modal"
          >
            ✕
          </button>

          {/* 제목 */}
          {/* drop-shadow를 추가해 글자가 배경에서 떠오르듯 선명해집니다 */}
          <h2 className="text-[var(--accent-blue)] text-2xl font-black mb-6 flex items-center gap-2 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]">
            📘 Mortgage Calculator Guide
          </h2>

          {/* 항목 리스트 */}
          <div className="space-y-5 text-[var(--text-main)]">
            {[
              {
                icon: "⌨️",
                title: "Input Options",
                desc: "Type values or adjust with sliders for instant results.",
              },
              {
                icon: "📊",
                title: "Key Comparison",
                desc: "Compare 15Y vs. 30Y strategies to find your ideal payment balance.",
              },
              {
                icon: "🔄",
                title: "30Y Standard",
                desc: "See how much you SAVE or the EXTRA COST.",
              },
              {
                icon: "⚡",
                title: "Real-Time",
                desc: "Monthly payments & total interest are auto-calculated instantly.",
              },
              {
                icon: "🎯",
                title: "Decision Support",
                desc: "Visualize long-term costs to choose the smartest loan strategy.",
              },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <span className="text-xl">{item.icon}</span>
                <div>
                  <p className="font-bold text-[var(--accent-blue)]">
                    {item.title}
                  </p>
                  <p className="text-sm opacity-80">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 하단 장식선 */}
          <div className="mt-8 pt-4 border-t border-[var(--border)] text-center text-xs text-[var(--text-main)] opacity-50 italic font-medium">
            "Maximize your savings with the right loan choice."
          </div>
        </div>
      )}
    </div>
  );
}

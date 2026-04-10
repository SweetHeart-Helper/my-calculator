"use client";

import React, { useState } from "react";

export default function RentVsBuyModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col items-start gap-4">
      {/* 📝 Guide toggle button */}
      <div className="relative group flex items-center gap-3">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-2xl hover:scale-110 transition-all cursor-pointer p-2 bg-[#E3DDCF] rounded-full shadow-md border-2 border-[#577187] flex items-center justify-center z-10"
        >
          {isOpen ? "✕" : "📝"}
        </button>

        {!isOpen && (
          <span className="px-3 py-1 bg-[#577187] text-white text-sm rounded-md shadow-sm animate-pulse font-medium">
            Rent vs Buy Guide
          </span>
        )}
      </div>

      {/* 📘 Guide Modal */}
      {isOpen && (
        <div className="relative w-full max-w-md bg-[var(--bg-card)] border-2 border-[var(--border)] rounded-[2.5rem] p-8 shadow-xl animate-in fade-in zoom-in duration-200">
          {/* Close button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsOpen(false);
            }}
            className="absolute top-4 right-6 text-[var(--text-main)] hover:scale-125 transition-all font-bold text-2xl opacity-80 hover:opacity-100 z-50 p-2 cursor-pointer"
            aria-label="Close modal"
          >
            ✕
          </button>

          {/* Title */}
          <h2 className="text-[var(--accent-blue)] text-2xl font-black mb-6 flex items-center gap-2 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]">
            📘 Rent vs Buy Guide
          </h2>

          {/* Guide Items */}
          <div className="space-y-5 text-[var(--text-main)]">
            {[
              {
                icon: "🏠",
                title: "Home Price",
                desc: "The purchase price of the home you might buy. This serves as the base for mortgage and tax estimates.",
              },
              {
                icon: "💵",
                title: "Monthly Rent",
                desc: "The total monthly rent you would pay if you continue renting instead of buying.",
              },
              {
                icon: "🏦",
                title: "Interest Rate",
                desc: "The expected annual mortgage interest rate for your home loan.",
              },
              {
                icon: "📅",
                title: "Years Staying",
                desc: "The duration you plan to live in the home, applied equally to both renting and buying scenarios.",
              },
              {
                icon: "⏳",
                title: "Break-Even Point",
                desc: "Identifies the exact moment when the cumulative cost of buying becomes lower than renting.",
              },
              {
                icon: "🏆",
                title: "Winner Check",
                desc: "Compare your projected net worth at the end of the staying period to see which option wins.",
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

          {/* Footer Disclaimer */}
          <div className="mt-8 pt-4 border-t border-[var(--border)] text-center text-xs text-[var(--text-main)] opacity-50 italic font-medium">
            ⚠️ These calculations are estimates based on standard financial
            models. Actual market rates, taxes, and insurance terms will vary.
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import React, { useState } from "react";

export default function MortgageModal() {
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
            ARM vs Fixed Guide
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
            📘 ARM vs Fixed-Rate Guide
          </h2>

          {/* Guide Items */}
          <div className="space-y-5 text-[var(--text-main)]">
            {[
              {
                icon: "⚖️",
                title: "Compare at a Glance",
                desc: "Check the initial monthly payments for both Adjustable-Rate (ARM) and Fixed-Rate mortgages side by side.",
              },
              {
                icon: "📈",
                title: "Future Rate Estimate",
                desc: "Our 'Smart Estimate' predicts future ARM rates based on market trends (Fixed+1.0% or ARM+2.5%) for a realistic preview.",
              },
              {
                icon: "⏳",
                title: "Break-Even Point",
                desc: "Find out exactly when the cumulative cost of an ARM will exceed a Fixed-rate loan. Perfect for short-term planning!",
              },
              {
                icon: "🛡️",
                title: "7-Year Total Cost",
                desc: "We calculate the total amount paid over the first 84 months to help you see the long-term impact of rate adjustments.",
              },
              {
                icon: "⚙️",
                title: "Manual Control",
                desc: "Switch to 'Manual Mode' to test your own future rate scenarios and see how they affect your break-even point.",
              },
              {
                icon: "📊",
                title: "Live Comparison",
                desc: "The chart visually tracks your balance and costs, making it easy to see which loan wins over time.",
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
            ⚠️ Calculations are estimates based on standard amortization. Actual
            market rates and lender terms will vary.
          </div>
        </div>
      )}
    </div>
  );
}

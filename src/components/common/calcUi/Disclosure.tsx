import React from "react";

/**
 * [CRITICAL] LEGAL PROTECTION SECTION
 * 금융 계산 기준 및 법적 면책 공고 컴포넌트
 */
const CalculationDisclosure = () => {
  return (
    <div className="mt-12 p-6 bg-[var(--bg-card)] rounded-2xl border border-[var(--border)] opacity-60 space-y-4">
      {/* Calculation Standards */}
      <div className="space-y-2">
        <h3 className="text-[11px] font-black uppercase tracking-wider text-[var(--text-main)]">
          Calculation Standards
        </h3>
        <div className="text-[10px] text-[var(--text-sub)] space-y-1 font-medium">
          <p>
            Monthly payments are estimated using standard 30-year amortization
            formulas (Principal & Interest only)
          </p>
          <p>
            ARM adjustments are based on hypothetical market rates (minimum of
            Fixed+1.0% or ARM+2.5%) unless manually overridden
          </p>
          <p>
            Total 7-Year Cost reflects the sum of 84 monthly payments and
            excludes taxes, insurance, or fees
          </p>
          <p>
            Break-even Analysis identifies the point where cumulative ARM costs
            exceed cumulative Fixed-rate costs
          </p>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="space-y-2 pt-2 border-t border-[var(--border)]/50">
        <h3 className="text-[11px] font-black uppercase tracking-wider text-[var(--text-main)]">
          Disclaimer
        </h3>
        <p className="text-[10px] text-[var(--text-sub)] leading-relaxed font-medium">
          This simulator is for informational purposes only and does not
          constitute financial advice or a commitment to lend Actual mortgage
          rates and terms are subject to lender approval, credit scores, and
          market volatility Future interest rate projections are strictly
          hypothetical We do not guarantee the accuracy of these calculations
          Please consult with a professional financial advisor or mortgage
          broker before making financial decisions
        </p>
      </div>
    </div>
  );
};

export default CalculationDisclosure;

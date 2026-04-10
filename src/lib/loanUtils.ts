// loanUtils.ts

// 월 상환액 계산 (PMT 공식)
export function calculateMonthlyPayment(
  principal: number,
  annualRate: number,
  years: number,
): number {
  const monthlyRate = annualRate / 100 / 12;
  const totalMonths = years * 12;

  if (monthlyRate === 0) return principal / totalMonths;

  return (
    (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -totalMonths))
  );
}

// Break-even 계산 (누적 상환액 기반)
export function calculateBreakEven(
  principal: number,
  armInitialRate: number,
  rateAfterAdjustment: number,
  fixedRate: number,
  loanTerm: number,
  fixedPeriod: number,
): { years: number; months: number } {
  const armInitialPayment = calculateMonthlyPayment(
    principal,
    armInitialRate,
    loanTerm,
  );
  const armAfterPayment = calculateMonthlyPayment(
    principal,
    rateAfterAdjustment,
    loanTerm,
  );
  const fixedPayment = calculateMonthlyPayment(principal, fixedRate, loanTerm);

  let cumulativeArm = 0;
  let cumulativeFixed = 0;
  let breakEvenMonth = loanTerm * 12;

  for (let month = 1; month <= loanTerm * 12; month++) {
    cumulativeArm +=
      month <= fixedPeriod * 12 ? armInitialPayment : armAfterPayment;
    cumulativeFixed += fixedPayment;

    if (month > fixedPeriod * 12 && cumulativeArm >= cumulativeFixed) {
      breakEvenMonth = month;
      break;
    }
  }

  // NaN 방지 및 "N/A" 처리
  if (
    !isFinite(breakEvenMonth) ||
    breakEvenMonth <= 0 ||
    breakEvenMonth > loanTerm * 12
  ) {
    return { years: loanTerm, months: 0 }; // 사실상 "N/A"
  }

  return {
    years: Math.floor(breakEvenMonth / 12),
    months: breakEvenMonth % 12,
  };
}

// useMortgageLogic.ts

export interface MortgageResult {
  monthlyPayment: number; // 기본 월 납입금 (원금+이자)
  totalInterest: number; // 전체 대출 기간 동안 지불한 총 이자
  payoffMonths: number; // 실제 완납까지 걸린 개월 수
}

export const calculateDetailedLoan = (
  principal: number,
  annualRate: number,
  years: number,
  extraPayment: number = 0,
): MortgageResult => {
  const monthlyRate = annualRate / 100 / 12;
  const totalMonths = years * 12;

  // 1. 표준 모기지 공식에 의한 기본 월 납입금 (P * r * (1+r)^n / ((1+r)^n - 1))
  const baseMonthlyPayment =
    monthlyRate === 0
      ? principal / (years * 12)
      : (principal * monthlyRate * Math.pow(1 + monthlyRate, years * 12)) /
        (Math.pow(1 + monthlyRate, years * 12) - 1);

  let remainingBalance = principal;
  let accumulatedInterest = 0;
  let monthsCount = 0;

  // 2. 월별 시뮬레이션 (추가 상환 및 마지막 달 처리)
  while (remainingBalance > 0.01 && monthsCount < 600) {
    // 최대 50년 제한
    const interestForMonth =
      Math.floor(remainingBalance * monthlyRate * 100) / 100;

    // 2. 이번 달 지불 가능 총액

    const scheduledPayment = baseMonthlyPayment + extraPayment;

    // 3. 마지막 달 처리: 잔액+이자가 납입액보다 작으면 딱 그만큼만 납입

    const actualPayment = Math.min(
      scheduledPayment,
      remainingBalance + interestForMonth,
    );

    // 4. 실제 원금 상환액 계산

    const principalRepayment =
      Math.floor((actualPayment - interestForMonth) * 100) / 100;

    accumulatedInterest += interestForMonth;
    remainingBalance =
      Math.floor((remainingBalance - principalRepayment) * 100) / 100;

    // 안전한 소수점 종료 처리
    if (remainingBalance < 0.01) remainingBalance = 0;
    monthsCount++;
  }

  return {
    monthlyPayment: baseMonthlyPayment, // UI 표시용으로는 기본금을 유지하거나 합산액을 선택
    totalInterest: accumulatedInterest,
    payoffMonths: monthsCount,
  };
};

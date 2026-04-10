// src/lib/mortgageUtils.ts

/**
 * [표준 대출 계산기 공통 로직]
 * 규칙 1: 월복리 기준 계산
 * 규칙 2: 마지막 달은 남은 잔액 + 이자만 납입 (Zero Balance)
 * 규칙 3: 소수점 0.01 이하 0 처리 (부동소수점 오차 방지)
 */
export const calculateStandardLoan = (
  principal: number,
  annualRate: number,
  years: number,
) => {
  const monthlyRate = annualRate / 100 / 12;
  const totalMonths = years * 12;

  // 원리금 균등 상환 공식 (PMT)
  // PMT = P * [r(1+r)^n] / [(1+r)^n - 1]
  const monthlyPaymentRaw =
    monthlyRate === 0
      ? principal / totalMonths
      : (principal * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1);

  // 규칙 3을 적용한 표준 월 납입액 (소수점 2자리 반올림)
  const monthlyPayment = Math.round(monthlyPaymentRaw * 100) / 100;

  let remainingBalance = principal;
  let totalInterest = 0;

  for (let i = 1; i <= totalMonths; i++) {
    let interestPayment = remainingBalance * monthlyRate;

    // 규칙 3: 0.01 미만 이자는 0원 처리
    if (interestPayment < 0.01) interestPayment = 0;

    let principalPayment = monthlyPayment - interestPayment;

    // 규칙 2: 마지막 달 처리 (잔액이 납입액보다 적으면 잔액만큼만 납입)
    if (i === totalMonths || remainingBalance < principalPayment) {
      principalPayment = remainingBalance;
    }

    totalInterest += interestPayment;
    remainingBalance -= principalPayment;

    // 잔액이 0이 되면 루프 종료
    if (remainingBalance <= 0) break;
  }

  return {
    monthlyPayment, // 매월 낼 돈
    totalInterest: Math.round(totalInterest * 100) / 100, // 총 이자
    totalCost: Math.round((principal + totalInterest) * 100) / 100, // 총 비용
    principal,
  };
};

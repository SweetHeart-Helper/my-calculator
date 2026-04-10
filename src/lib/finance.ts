/**
 * 시간(년 단위 소수점)을 받아서 "X years Y months" 형식의 읽기 쉬운 텍스트로 변환합니다.
 */
export const formatTime = (yearFraction: number): string => {
  if (!yearFraction || yearFraction >= 99) return "N/A";

  const totalMonths = Math.round(yearFraction * 12);
  const y = Math.floor(totalMonths / 12);
  const m = totalMonths % 12;

  const yText = y === 1 ? "1 year" : `${y} years`;
  const mText = m === 1 ? "1 month" : `${m} months`;

  if (y === 0) return mText;
  if (m === 0) return yText;
  return `${yText} ${mText}`;
};

/**
 * 표준 원리금 균등 상환(Amortization) 공식에 따른 월 납입금을 계산합니다.
 * @param principal 대출 원금
 * @param annualRate 연 이자율 (%)
 * @param years 대출 기간 (년)
 * @returns 센트 단위에서 반올림된 월 납입금
 */
export const calculatePMT = (
  principal: number,
  annualRate: number,
  years: number,
): number => {
  const r = annualRate / 100 / 12; // 월 이자율
  const n = years * 12; // 총 납입 횟수

  // 이자율이 0%인 경우 단순 나눗셈 처리
  if (r === 0) return Math.round((principal / n) * 100) / 100;

  const pmt = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  return Math.round(pmt * 100) / 100;
};

/**
 * 잔액에 이자율을 적용하여 이자 금액을 계산합니다.
 * 0.01 미만의 금액은 0으로 처리하는 정밀 계산 규칙이 적용되어 있습니다.
 */
export const calculateInterest = (
  balance: number,
  annualRate: number,
): number => {
  const r = annualRate / 100 / 12;
  let interest = Math.round(balance * r * 100) / 100;

  // 0.01 이하 0 처리 규칙 반영
  if (interest < 0.01) interest = 0;

  return interest;
};

// 사용방법
// 정밀도 유지: 사용자가 명시한 0.01 이하 0 처리 로직을 calculateInterest 함수로 별도 분리하여 금융 모델의 정확성을 유지했습니다.

// 재사용성: calculatePMT는 대출 관련 다른 계산기 앱에서도 즉시 가져다 쓸 수 있는 표준 공식입니다.

// 유지보수: 이자 계산 방식이나 소수점 처리 규칙이 변경될 경우, 이 파일 한 곳만 수정하면 프로젝트 전체에 반영됩니다.
// import { formatTime, calculatePMT, calculateInterest } from "@/utils/finance";

// // ...중략...
// // 기존 내부 함수들을 제거하고 import한 함수를 사용
// const initialPmt = calculatePMT(p, initialRate, term);
// const interest = calculateInterest(balance, currentRate);

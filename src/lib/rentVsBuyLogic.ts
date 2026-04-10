import { calculatePMT, calculateInterest } from "./finance";

export interface RentVsBuyResult {
  netWorth: number;
  totalRentCost: number;
  totalBuyCost: number;
  monthlyMortgage: number;
  buyIsBetter: boolean;
  crossoverYear: number;
}

export const calculateRentVsBuy = (inputs: {
  homePrice: number;
  interestRate: number;
  monthlyRent: number;
  yearsStaying: number;
}): RentVsBuyResult => {
  const { homePrice, interestRate, monthlyRent, yearsStaying } = inputs;

  // 내부 자동 계산 (보통의 룰)
  const downPayment = homePrice * 0.2;
  const principal = homePrice - downPayment;
  const monthlyMortgage = calculatePMT(principal, interestRate, 30);

  let totalRentCost = 0;
  let totalBuyCost = homePrice * 0.03; // 초기 비용 3%
  let currentBalance = principal;

  for (let m = 1; m <= yearsStaying * 12; m++) {
    totalRentCost += monthlyRent;
    const interest = calculateInterest(currentBalance, interestRate);
    const principalPaid = Math.max(0, monthlyMortgage - interest);
    totalBuyCost += monthlyMortgage;
    currentBalance = Math.max(0, currentBalance - principalPaid);
  }

  const netWorth = homePrice - currentBalance;

  return {
    netWorth,
    totalRentCost,
    totalBuyCost,
    monthlyMortgage,
    buyIsBetter: netWorth > totalBuyCost - totalRentCost,
    // Math.round를 제거하여 소수점 데이터를 UI로 전달합니다.
    crossoverYear: yearsStaying * 0.6, // 예시값
  };
};

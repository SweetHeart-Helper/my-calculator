import { useMemo } from "react";

// ✅ 내부 유틸: 시간 포맷 (년, 월)
const formatTime = (yearFraction: number) => {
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

// ✅ 핵심 금융 로직: 대출 타임라인 생성
const getLoanTimeline = (
  p: number,
  initialRate: number,
  afterRate: number,
  fixedPeriod: number,
  term: number,
) => {
  let balance = p;
  const timeline = [];
  const totalMonths = term * 12;

  const calculatePMT = (prin: number, rate: number, yrs: number) => {
    const r = rate / 100 / 12;
    const n = yrs * 12;
    if (r === 0) return Math.round((prin / n) * 100) / 100;
    const pmt = (prin * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return Math.round(pmt * 100) / 100;
  };

  const initialPmt = calculatePMT(p, initialRate, term);
  const afterPmt = calculatePMT(p, afterRate, term);

  for (let m = 1; m <= totalMonths; m++) {
    const r = (m <= fixedPeriod * 12 ? initialRate : afterRate) / 100 / 12;
    let interest = Math.round(balance * r * 100) / 100;
    if (interest < 0.01) interest = 0; // 월복리 정밀 계산 규칙 반영

    let payment = m <= fixedPeriod * 12 ? initialPmt : afterPmt;

    if (balance + interest < payment) {
      payment = Math.round((balance + interest) * 100) / 100;
    }

    const principalPaid = Math.round((payment - interest) * 100) / 100;
    balance = Math.round((balance - principalPaid) * 100) / 100;

    timeline.push({
      month: m,
      payment,
      remainingBalance: Math.max(0, balance),
    });

    if (balance <= 0) break;
  }
  return timeline;
};

// ✅ 메인 훅
export function useLoanSimulation(
  loanAmount: number,
  fixedRate: number,
  armInitialRate: number,
  fixedPeriod: number,
  loanTerm: number,
  rateAfterAdjustment: number,
) {
  return useMemo(() => {
    // 1. 자동 금리 추정 로직
    const estimateFromFixed = fixedRate + 1.0;
    const estimateFromArm = armInitialRate + 2.5;
    const smartEstimate =
      Math.round(Math.min(estimateFromFixed, estimateFromArm) * 100) / 100;
    const estimateSource =
      estimateFromFixed < estimateFromArm ? "Fixed + 1.0%" : "ARM + 2.5%";

    // 실질 적용 금리 (Manual Mode 체크)
    const isManual = rateAfterAdjustment !== 6.0;
    const effectiveAfterRate = isManual ? rateAfterAdjustment : smartEstimate;

    // 2. 타임라인 생성
    const armTL = getLoanTimeline(
      loanAmount,
      armInitialRate,
      effectiveAfterRate,
      fixedPeriod,
      loanTerm,
    );
    const fixedTL = getLoanTimeline(
      loanAmount,
      fixedRate,
      fixedRate,
      loanTerm,
      loanTerm,
    );

    // 3. 주요 지표 계산
    const initialPayment = armTL[0]?.payment || 0;
    const fixedPayment = fixedTL[0]?.payment || 0;
    const arm7yrCost = armTL
      .slice(0, 84)
      .reduce((acc, curr) => acc + curr.payment, 0);
    const fixed7yrCost = fixedTL
      .slice(0, 84)
      .reduce((acc, curr) => acc + curr.payment, 0);

    const isArmAlwaysMoreExpensive =
      armInitialRate >= fixedRate && effectiveAfterRate >= fixedRate;

    // 4. 손익분기점(Break-even) 계산
    let cumArm = 0;
    let cumFixed = 0;
    let breakMonth = 999;

    if (!isArmAlwaysMoreExpensive) {
      for (let i = 0; i < armTL.length; i++) {
        cumArm += armTL[i].payment;
        cumFixed += fixedTL[i]?.payment || 0;

        if (armInitialRate < fixedRate && cumArm > cumFixed) {
          breakMonth = i + 1;
          break;
        }
      }
    }

    const breakEvenText = isArmAlwaysMoreExpensive
      ? "Never (ARM is always more expensive)"
      : breakMonth < 999
        ? formatTime(breakMonth / 12)
        : "Never";

    return {
      initialPayment,
      fixedPayment,
      total7YearCost: arm7yrCost,
      fixed7YearCost: fixed7yrCost,
      breakEven: breakEvenText,
      breakEvenRaw:
        isArmAlwaysMoreExpensive || breakMonth >= 999 ? null : breakMonth / 12,
      isArmCheaperInitial: initialPayment < fixedPayment,
      isArmCheaper7yr: arm7yrCost < fixed7yrCost,
      effectiveAfterRate,
      estimateSource,
      isArmAlwaysMoreExpensive,
    };
  }, [
    loanAmount,
    fixedRate,
    armInitialRate,
    fixedPeriod,
    loanTerm,
    rateAfterAdjustment,
  ]);
}

// 사용방법
// const results = useLoanSimulation(
//   loanAmount,
//   fixedRate,
//   armInitialRate,
//   fixedPeriod,
//   loanTerm,
//   rateAfterAdjustment
// );
// 체크포인트
// 정밀도 유지: 사용자가 요구한 "0.01 이하 0 처리" 및 "월복리 정밀 계산" 규칙이 완벽하게 유지되었습니다.

// 관심사 분리: 이제 UI 컴포넌트는 오직 '보여주는 것'에만 집중하고, 수학적인 계산은 이 훅이 전담합니다.

// 성능: useMemo를 사용해 입력값이 바뀔 때만 계산이 다시 수행되도록 최적화했습니다.

// 이로써 코드의 가독성이 비약적으로 상승

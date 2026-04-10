"use client";

import React, { useState, useEffect, useRef } from "react";
// import "./css/style.css"; // 경로에 맞춰 활성화하세요

// ==========================================
// [1번 구역] 표준 연산 로직 (Standardized Logic)
// ==========================================
const calculateLoanStandard = (
  principal: number,
  annualRate: number,
  years: number,
) => {
  if (principal <= 0 || annualRate <= 0 || years <= 0) {
    return { monthly: 0, totalInterest: 0, payoffMonths: 0 };
  }

  const monthlyRate = annualRate / 100 / 12;
  const numberOfPayments = years * 12;
  let balance = principal;
  let totalInterest = 0;
  let months = 0; // 월 납입액 공식 (PMT)

  const monthlyPayment =
    (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
    (Math.pow(1 + monthlyRate, numberOfPayments) - 1); // 상환 시뮬레이션 (월복리 및 잔액 기반)

  while (balance > 0.01 && months < numberOfPayments + 12) {
    // 오차 대비 약간의 여유
    const interest = balance * monthlyRate;
    let payment = monthlyPayment; // 마지막 달 처리 (잔액 + 이자가 월 납입액보다 적을 때)

    if (balance + interest < monthlyPayment) {
      payment = balance + interest;
    }

    balance = balance + interest - payment;
    totalInterest += interest;
    months++;
  } // 소수점 처리 (0.01 이하 절삭)

  const round2 = (val: number) => {
    const rounded = Math.round(val * 100) / 100;
    return rounded < 0.01 ? 0 : rounded;
  };

  return {
    monthly: round2(monthlyPayment),
    totalInterest: round2(totalInterest),
    payoffMonths: months,
  };
};

// ==========================================
// [2번 구역] 메인 계산기 컴포넌트
// ==========================================
export default function MortgageCalculator() {
  const [loanAmount, setLoanAmount] = useState<number>(300000);
  const [interestRate, setInterestRate] = useState<number>(6.0);
  const [loanTerm, setLoanTerm] = useState<number>(15); // [적용] 새로운 표준 계산 로직 사용

  const standard = calculateLoanStandard(loanAmount, interestRate, 30);
  const currentStrategy = calculateLoanStandard(
    loanAmount,
    interestRate,
    loanTerm,
  );

  const difference = standard.totalInterest - currentStrategy.totalInterest;
  const isSaved = difference >= 0;

  return (
    <div className="w-full flex justify-center items-center py-10 px-4 relative">
      {" "}
      <div className="w-full max-w-xl p-6 md:p-10 rounded-[2.5rem] shadow-2xl border-[1.5px] border-[#BDAF99]/50 dark:border-[#BDAF99]/20 text-[#1a1a1a] dark:text-white font-sans relative">
        {/* 입력 슬라이더 섹션 */}{" "}
        <div className="space-y-10 mb-12">
          {" "}
          <SliderInput
            label="Loan Amount ($)"
            tooltip="The total amount of money you are borrowing to purchase your home."
            value={loanAmount}
            min={0}
            max={3000000}
            step={10000}
            onChange={setLoanAmount}
            isCurrency
          />{" "}
          <SliderInput
            label="Interest Rate (%)"
            tooltip="The annual cost of borrowing the money, expressed as a percentage." // 추가
            value={interestRate}
            min={0.1} // 0으로 나누기 방지
            max={20}
            step={0.01}
            onChange={setInterestRate}
            isRate
          />{" "}
          <SliderInput
            label="Loan Term (Years)"
            tooltip="The number of years you have to repay the loan. Most fixed-rate mortgages are for 15, 20, or 30 years."
            value={loanTerm}
            min={1}
            max={40}
            step={1}
            onChange={setLoanTerm}
            isYear
          />{" "}
        </div>
        {/* 결과 카드 레이아웃 */}{" "}
        <div className="space-y-8 mb-10 text-center">
          {/* 현재 전략 카드 */}{" "}
          <div className="p-8 bg-[#E3DDCF] rounded-3xl border-[1.5px] border-[#BDAF99] shadow-[0_6px_0_0_#BDAF99]/60">
            {" "}
            <h3
              style={{ fontSize: "18px" }}
              className="font-bold mb-4 text-[#4a4235] uppercase tracking-tighter"
            >
              {loanTerm}-Year Strategy{" "}
            </h3>{" "}
            <p
              style={{ fontSize: "36px" }}
              className="font-black mb-2 leading-tight text-[#1a1a1a]"
            >
              ${Math.round(currentStrategy.monthly).toLocaleString()}{" "}
            </p>{" "}
            <p
              style={{ fontSize: "18px" }}
              className="font-bold mt-4 text-[#b25139]"
            >
              Total Interest: ${" "}
              {Math.round(currentStrategy.totalInterest).toLocaleString()}{" "}
            </p>{" "}
          </div>
          {/* 30년 표준 비교 카드 */}{" "}
          <div className="p-8 bg-[#E3DDCF] rounded-3xl border-[1.5px] border-[#BDAF99]/80 shadow-[0_6px_0_0_#BDAF99]/30">
            {" "}
            <h3
              style={{ fontSize: "18px" }}
              className="font-bold mb-4 text-[#4a4235] uppercase tracking-tighter"
            >
              30-Year Standard{" "}
            </h3>{" "}
            <p
              style={{ fontSize: "36px" }}
              className="font-black mb-2 leading-tight text-[#1a1a1a]"
            >
              ${Math.round(standard.monthly).toLocaleString()}{" "}
            </p>{" "}
            <p
              style={{ fontSize: "18px" }}
              className="font-bold mt-4 text-[#b25139]"
            >
              Total Interest: ${" "}
              {Math.round(standard.totalInterest).toLocaleString()}{" "}
            </p>{" "}
          </div>{" "}
        </div>
        {/* 하단 세이빙 요약 바 */}{" "}
        <div
          className={`p-6 rounded-2xl text-center font-bold border-[1.5px] shadow-[0_4px_0_0_rgba(0,0,0,0.15)] transition-colors 
          ${isSaved ? "bg-[#BDAF99] border-[#8e7f67] text-[#1a1a1a]" : "bg-[#D37861] border-[#b0614d] text-white"}`}
        >
          {" "}
          <p
            style={{ fontSize: "14px" }}
            className="font-bold mb-1 text-inherit opacity-90"
          >
            {" "}
            {isSaved
              ? `Compared to 30Y (${30 - loanTerm}y earlier)`
              : `Compared to 30Y (${loanTerm - 30}y longer)`}{" "}
          </p>{" "}
          <div className="flex items-center justify-center">
            {" "}
            <span
              style={{ fontSize: "28px" }}
              className="font-black mx-2 text-inherit"
            >
              ${Math.abs(Math.round(difference)).toLocaleString()}{" "}
            </span>{" "}
            <span style={{ fontSize: "20px" }} className="text-inherit">
              {isSaved ? "SAVED!" : "EXTRA COST!"}{" "}
            </span>{" "}
          </div>{" "}
        </div>{" "}
        {/* --- Amazon Associates Section (Dark/Light Mode Ready) --- */}
        <div className="mt-10 p-6 rounded-[2rem] border border-[#BDAF99]/30 bg-[#E3DDCF]/20 dark:bg-[#BDAF99]/10 text-center">
          <p className="text-[11px] font-bold text-[#9c917f] dark:text-[#BDAF99] mb-4 uppercase tracking-widest opacity-80">
            Handpicked for You
          </p>

          <a
            href="https://amzn.to/4vkUY3Z"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#BDAF99] hover:bg-[#a69882] dark:bg-[#BDAF99]/80 dark:hover:bg-[#BDAF99] text-white dark:text-[#1a1a1a] font-bold py-3 px-10 rounded-full transition-all duration-300 shadow-sm hover:shadow-md active:scale-95 text-[13px]"
          >
            Explore Daily Essentials
          </a>

          <p className="mt-4 text-[9px] text-[#9c917f] dark:text-[#BDAF99]/60 italic leading-relaxed opacity-60">
            As an Amazon Associate, I earn from qualifying purchases.
            <br />
            Check out today's featured deals to support our free tools.
          </p>
        </div>
        {/* 🚩 여기에서부터 추가하세요 (Calculation Standards & Disclaimer) */}{" "}
        <div className="mt-10 space-y-5 border-t border-[#BDAF99]/20 pt-8">
          {/* 계산 기준 섹션 */}{" "}
          <div className="p-5 rounded-[1.5rem] bg-[#E3DDCF]/30 text-[#4a4235] dark:text-[#BDAF99]/80">
            {" "}
            <h4
              style={{ fontSize: "13px" }}
              className="font-black mb-3 uppercase tracking-widest flex items-center gap-2 opacity-80"
            >
              <span className="text-[15px]">📘</span> Calculation Standards{" "}
            </h4>{" "}
            <ul
              className="space-y-2 font-bold"
              style={{ fontSize: "11.5px", lineHeight: "1.5" }}
            >
              {" "}
              <li className="flex items-start gap-2">
                <span className="opacity-40">•</span>{" "}
                <span>
                  Monthly payments are calculated using the standard fixed-rate
                  mortgage amortization formula.{" "}
                </span>{" "}
              </li>{" "}
              <li className="flex items-start gap-2">
                <span className="opacity-40">•</span>{" "}
                <span>
                  Extra payments are applied directly to the principal balance
                  for faster payoff.{" "}
                </span>{" "}
              </li>{" "}
              <li className="flex items-start gap-2">
                <span className="opacity-40">•</span>{" "}
                <span>
                  Refinance calculations include closing costs rolled into the
                  new loan principal.{" "}
                </span>{" "}
              </li>{" "}
              <li className="flex items-start gap-2">
                <span className="opacity-40">•</span>{" "}
                <span>
                  Final payment settles remaining principal plus accrued
                  interest exactly.{" "}
                </span>{" "}
              </li>{" "}
              <li className="flex items-start gap-2">
                <span className="opacity-40">•</span>{" "}
                <span>
                  All results are rounded to two decimals for standardized
                  consistency.{" "}
                </span>{" "}
              </li>{" "}
            </ul>{" "}
          </div>
          {/* 면책 조항 */}{" "}
          <p
            style={{
              fontSize: "10px",
              color: "var(--text-main)",
              opacity: 0.6,
            }}
            className="text-center italic leading-relaxed px-2"
          >
            ⚠️ This calculator is for educational and reference purposes only.
            Actual loan terms may vary based on credit score and lender
            policies. Please consult with your lender or financial advisor for
            official figures.{" "}
          </p>{" "}
        </div>
        {/* 🚩 여기까지 추가 끝 */}{" "}
      </div>{" "}
    </div>
  );
}

// ==========================================
// [3번 구역] SliderInput - 변경 없음 (색상/폰트 유지)
// ==========================================
function SliderInput({
  label,
  tooltip,
  value,
  min,
  max,
  step,
  onChange,
  isCurrency,
  isRate,
  isYear,
}: any) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [displayValue, setDisplayValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false); // 모바일 터치 상태 추가

  useEffect(() => {
    if (!isFocused) {
      setDisplayValue(value === 0 ? "" : value.toString());
    }
  }, [value, isFocused]);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(e.target.value);
    onChange(newValue);
    setDisplayValue(newValue === 0 ? "" : newValue.toString());
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // 1. 숫자와 소수점만 허용 (연도는 소수점 제외)
    let raw = e.target.value.replace(isYear ? /[^0-9]/g : /[^0-9.]/g, ""); // 2. [핵심] 소수점 둘째 자리까지만 slice로 강제 제한

    if (raw.includes(".")) {
      const parts = raw.split("."); // 소수점 부분이 2자리를 넘으면 자름
      if (parts[1].length > 2) {
        raw = `${parts[0]}.${parts[1].slice(0, 2)}`;
      } // 소수점이 두 개 찍히는 것 방지 (ex: 1.2.3 -> 1.2)
      if (parts.length > 2) {
        raw = `${parts[0]}.${parts[1]}`;
      }
    } // 3. 빈 값 처리 (지우는 중일 때 0으로 변하는 것 방지)

    if (raw === "" || raw === ".") {
      setDisplayValue(raw);
      return;
    }

    let num = parseFloat(raw); // 4. 최대값 제한

    if (num > max) {
      num = max;
      raw = max.toString();
    }

    setDisplayValue(raw); // 5. 부모 상태 업데이트 (유효한 숫자일 때만)

    if (!isNaN(num)) {
      onChange(num);
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (displayValue === "" || displayValue === ".") {
      setDisplayValue("");
      onChange(0);
    } else {
      const finalNum = parseFloat(displayValue);
      setDisplayValue(finalNum.toString());
      onChange(finalNum);
    }
  };

  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="flex flex-col gap-3">
      {" "}
      <div className="flex justify-between items-end px-1 mb-1">
        {" "}
        <div
          className="flex items-center gap-1 relative group cursor-help"
          onClick={() => setShowTooltip(!showTooltip)} // 터치 시 토글
          onMouseLeave={() => setShowTooltip(false)} // 마우스 나갈 때 닫기
        >
          <label
            style={{ fontSize: "11px" }}
            className="font-black text-[#3D362A] dark:text-[#BDAF99] uppercase tracking-widest leading-none pointer-events-none"
          >
            {label}
          </label>
          {tooltip && (
            <>
              <span className="text-[9px] border border-[#3D362A]/30 dark:border-[#BDAF99]/50 bg-[#3D362A]/5 dark:bg-[#BDAF99]/10 text-[#3D362A] dark:text-[#BDAF99] rounded-full w-3.5 h-3.5 flex items-center justify-center font-black">
                ?
              </span>
              <div
                className={`absolute bottom-full left-0 mb-2 w-64 p-3 bg-gray-800 text-white text-[11px] leading-relaxed rounded-lg transition-opacity pointer-events-none z-50 shadow-xl border border-gray-600 font-medium normal-case tracking-normal text-left
                ${showTooltip ? "opacity-100" : "opacity-0 group-hover:opacity-100"}
              `}
              >
                {tooltip}
                <div className="absolute top-full left-2 border-8 border-transparent border-t-gray-800" />
              </div>
            </>
          )}
        </div>{" "}
        <span
          style={{
            color: "#9c917f",
            fontSize: "clamp(18px, 4.5vw, 24px)",
            fontWeight: "900",
            letterSpacing: "-0.02em",
          }}
        >
          {" "}
          {isCurrency
            ? `$ ${value.toLocaleString()}`
            : isRate
              ? `${value.toFixed(2)} %`
              : `${value} yrs`}{" "}
        </span>{" "}
      </div>{" "}
      <div className="flex justify-between items-center px-1">
        {" "}
        <div className="w-full mr-6">
          {" "}
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={handleSliderChange}
            style={{
              background: `linear-gradient(to right, #BDAF99 0%, #BDAF99 ${percentage}%, rgba(0, 0, 0, 0.1) ${percentage}%, rgba(0, 0, 0, 0.1) 100%)`,
              touchAction: "none",
            }}
            className="w-full h-2.5 rounded-lg appearance-none cursor-pointer outline-none"
          />{" "}
        </div>{" "}
        <div
          className={`
          flex items-center px-3 py-1.5 w-[110px] shrink-0 rounded-xl border-2 transition-all 
          ${isFocused ? "bg-[#BDAF99] border-[#577187]" : "bg-white border-[#577187]/30"}
        `}
        >
          {" "}
          <input
            ref={inputRef}
            type="text"
            value={displayValue}
            style={{ fontSize: "16px" }}
            onChange={handleInputChange}
            onFocus={() => setIsFocused(true)}
            onBlur={handleBlur}
            placeholder="0"
            className="w-full bg-transparent text-right font-black text-[#2d2a26] focus:outline-none"
          />{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
}

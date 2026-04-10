"use client";

import React, { useState, useEffect, useRef } from "react";

export default function SliderInput({
  label,
  tooltip,
  isMobileTooltip = true,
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
  const [showTooltip, setShowTooltip] = useState(false);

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
    let raw = e.target.value.replace(isYear ? /[^0-9]/g : /[^0-9.]/g, "");

    if (isRate && raw.includes(".")) {
      const [integer, fraction] = raw.split(".");
      if (fraction && fraction.length > 2) return;
    }

    if (raw === "" || raw === ".") {
      setDisplayValue(raw);
      return;
    }

    let num = parseFloat(raw);
    if (num > max) {
      num = max;
      raw = max.toString();
    }

    setDisplayValue(raw);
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
      <div className="flex justify-between items-end px-1 mb-1">
        {/* 라벨: 11px 고정 / 모드 대응 컬러 */}
        <div
          className="flex items-center gap-1 relative group cursor-help"
          onClick={() => {
            if (isMobileTooltip) setShowTooltip(!showTooltip);
          }}
          onMouseLeave={() => setShowTooltip(false)}
        >
          <label
            style={{ fontSize: "11px" }}
            className="font-black text-[var(--text-main)] opacity-40 uppercase tracking-widest leading-none pointer-events-none"
          >
            {label}
          </label>
          {tooltip && (
            <>
              <span className="text-[10px] opacity-40 border border-[var(--text-main)] rounded-full w-3 h-3 flex items-center justify-center font-bold">
                ?
              </span>
              <div
                className={`absolute bottom-full left-0 mb-2 w-64 p-3 bg-gray-800 text-white text-[11px] leading-relaxed rounded-lg transition-opacity pointer-events-none z-50 shadow-xl border border-gray-600 font-medium normal-case tracking-normal
                ${showTooltip ? "opacity-100" : "opacity-0 group-hover:opacity-100"}
              `}
              >
                {tooltip}
                <div className="absolute top-full left-2 border-8 border-transparent border-t-gray-800" />
              </div>
            </>
          )}
        </div>

        {/* 우측 숫자 표시: px 단위로 크기 고정 / 시스템 모드 대응 컬러 */}
        <span
          className="antialiased font-black text-[var(--text-main)]"
          style={{
            fontSize: "20px", // 폰트 크기 고정 (깨짐 방지)
            fontWeight: "900",
            whiteSpace: "nowrap",
            letterSpacing: "-0.02em",
          }}
        >
          {isCurrency
            ? `$ ${value.toLocaleString()}`
            : isRate
              ? `${value.toFixed(2)} %`
              : `${value} yrs`}
        </span>
      </div>

      <div className="flex justify-between items-center px-1">
        {/* 슬라이더 구역 */}
        <div className="w-full mr-6">
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={handleSliderChange}
            style={{
              /* 슬라이더 컬러는 포인트 색상(#BDAF99) 유지 */
              background: `linear-gradient(to right, #BDAF99 0%, #BDAF99 ${percentage}%, var(--border) ${percentage}%, var(--border) 100%)`,
              touchAction: "none",
            }}
            className="w-full h-2 rounded-lg appearance-none cursor-pointer outline-none"
          />
        </div>

        {/* 입력창 구역: 다크모드 대응을 위해 배경/글자색 변수 사용 */}
        <div
          className={`
          flex items-center px-3 py-1.5 w-[100px] shrink-0 rounded-xl border-2 transition-all duration-200
          ${
            isFocused
              ? "bg-[#BDAF99] border-[#BDAF99] shadow-inner"
              : "bg-[var(--bg-card)] border-[var(--border)]"
          }
        `}
        >
          <input
            ref={inputRef}
            type="text"
            value={displayValue}
            style={{ fontSize: "14px" }} // 입력창 폰트 고정
            onChange={handleInputChange}
            onFocus={() => setIsFocused(true)}
            onBlur={handleBlur}
            placeholder="0"
            className={`w-full bg-transparent text-right font-black focus:outline-none min-w-0 
              ${isFocused ? "text-slate-900" : "text-[var(--text-main)]"}`}
          />
        </div>
      </div>
    </div>
  );
}

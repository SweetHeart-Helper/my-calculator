"use client";

import React, { useState, useEffect, useCallback } from "react";

export default function StandardCalculator() {
  const [current, setCurrent] = useState("0");
  const [formula, setFormula] = useState<string[]>([]);
  const [displayFormula, setDisplayFormula] = useState("");
  const [isCalculated, setIsCalculated] = useState(false);
  const [waitingForNext, setWaitingForNext] = useState(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const precise = (num: number) => {
    if (isNaN(num) || !isFinite(num)) return NaN;
    const intermediate = parseFloat(num.toPrecision(12));
    return Math.round((intermediate + Number.EPSILON) * 100) / 100;
  };

  const formatNum = (val: string) => {
    if (val === "Error" || val === "NaN") return "Error";
    const [int, dec] = val.split(".");
    return dec !== undefined
      ? `${Number(int).toLocaleString()}.${dec}`
      : Number(int).toLocaleString();
  };

  const performCalc = (f: string[]) => {
    if (f.length === 0) return 0;
    let res = parseFloat(f[0]);
    for (let i = 1; i < f.length; i += 2) {
      const op = f[i];
      const val = parseFloat(f[i + 1]);
      if (isNaN(val)) continue;
      if (op === "+") res += val;
      else if (op === "-") res -= val;
      else if (op === "*" || op === "×") res *= val;
      else if (op === "/" || op === "÷") res = val === 0 ? NaN : res / val;
    }
    return res;
  };

  const handleNumber = useCallback(
    (num: string) => {
      if (
        current.replace(/[,.]/g, "").length >= 12 &&
        !isCalculated &&
        !waitingForNext
      )
        return;
      if (isCalculated || waitingForNext) {
        setCurrent(num === "." ? "0." : num);
        setWaitingForNext(false);
        if (isCalculated) {
          setFormula([]);
          setDisplayFormula("");
        }
        setIsCalculated(false);
      } else {
        setCurrent((prev) => {
          if (num === "." && prev.includes(".")) return prev;
          if (prev === "0") return num === "." ? "0." : num;
          return prev + num;
        });
      }
    },
    [current, isCalculated, waitingForNext],
  );

  const handleOperator = useCallback(
    (op: string) => {
      if (waitingForNext && formula.length > 0) {
        setFormula((prev) => [...prev.slice(0, -1), op]);
        return;
      }
      const newFormula = [...formula, current, op];
      setFormula(newFormula);
      const intermediateResult = performCalc(newFormula.slice(0, -1));
      setCurrent(
        isNaN(intermediateResult)
          ? "Error"
          : parseFloat(intermediateResult.toPrecision(12)).toString(),
      );
      setWaitingForNext(true);
      setIsCalculated(false);
      setDisplayFormula("");
    },
    [current, formula, waitingForNext],
  );

  const calculate = useCallback(() => {
    if (formula.length === 0 || isCalculated) return;
    const finalFormula = [...formula, current];
    const result = performCalc(finalFormula);
    const resultStr = isNaN(result) ? "Error" : precise(result).toString();
    setDisplayFormula(finalFormula.join(" ") + " =");
    setCurrent(resultStr);
    setFormula([]);
    setIsCalculated(true);
    setWaitingForNext(false);
  }, [formula, current, isCalculated]);

  const clear = useCallback(() => {
    setCurrent("0");
    setFormula([]);
    setDisplayFormula("");
    setIsCalculated(false);
    setWaitingForNext(false);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const { key } = e;
      setActiveKey(key);
      setTimeout(() => setActiveKey(null), 100);
      if (/[0-9]/.test(key)) handleNumber(key);
      else if (key === "+") handleOperator("+");
      else if (key === "-") handleOperator("-");
      else if (key === "*") handleOperator("×");
      else if (key === "/") {
        e.preventDefault();
        handleOperator("÷");
      } else if (key === "Enter" || key === "=") {
        e.preventDefault();
        calculate();
      } else if (key === "Backspace") {
        setCurrent((p) => (p.length > 1 ? p.slice(0, -1) : "0"));
      } else if (key === "Escape") {
        clear();
      } else if (key === ".") {
        handleNumber(".");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, handleNumber, handleOperator, calculate, clear]);

  return (
    <div className="flex flex-col items-center justify-center p-6 select-none font-sans rounded-3xl">
      <div className="w-full max-w-[340px] bg-[#577187] rounded-[2.5rem] p-8 shadow-2xl border border-[#4a6174]">
        <div className="mb-8 p-6 bg-[#b1afb2] rounded-2xl shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)] border border-[#a09ea1] flex flex-col items-end min-h-[140px] justify-end overflow-hidden">
          <div className="text-[#5c554a] text-[14px] mb-2 text-right w-full font-medium opacity-80 h-6 overflow-hidden whitespace-nowrap">
            {displayFormula || formula.join(" ")}
          </div>
          <div className="text-[#2d2a26] text-[48px] font-semibold text-right w-full tracking-tighter break-all">
            {formatNum(current)}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3">
          <Btn id="Escape" onClick={clear} variant="func" activeKey={activeKey}>
            AC
          </Btn>
          <Btn
            id="Backspace"
            onClick={() =>
              setCurrent((p) => (p.length > 1 ? p.slice(0, -1) : "0"))
            }
            variant="func"
            activeKey={activeKey}
          >
            ⌫
          </Btn>
          <Btn
            id="/"
            onClick={() => handleOperator("÷")}
            variant="op"
            activeKey={activeKey}
          >
            ÷
          </Btn>
          <Btn
            id="*"
            onClick={() => handleOperator("×")}
            variant="op"
            activeKey={activeKey}
          >
            ×
          </Btn>
          <Btn id="7" onClick={() => handleNumber("7")} activeKey={activeKey}>
            7
          </Btn>
          <Btn id="8" onClick={() => handleNumber("8")} activeKey={activeKey}>
            8
          </Btn>
          <Btn id="9" onClick={() => handleNumber("9")} activeKey={activeKey}>
            9
          </Btn>
          <Btn
            id="-"
            onClick={() => handleOperator("-")}
            variant="op"
            activeKey={activeKey}
          >
            −
          </Btn>
          <Btn id="4" onClick={() => handleNumber("4")} activeKey={activeKey}>
            4
          </Btn>
          <Btn id="5" onClick={() => handleNumber("5")} activeKey={activeKey}>
            5
          </Btn>
          <Btn id="6" onClick={() => handleNumber("6")} activeKey={activeKey}>
            6
          </Btn>
          <div className="row-span-2">
            <Btn
              id="+"
              onClick={() => handleOperator("+")}
              variant="op"
              activeKey={activeKey}
              className="h-full"
            >
              +
            </Btn>
          </div>
          <Btn id="1" onClick={() => handleNumber("1")} activeKey={activeKey}>
            1
          </Btn>
          <Btn id="2" onClick={() => handleNumber("2")} activeKey={activeKey}>
            2
          </Btn>
          <Btn id="3" onClick={() => handleNumber("3")} activeKey={activeKey}>
            3
          </Btn>
          <Btn id="0" onClick={() => handleNumber("0")} activeKey={activeKey}>
            0
          </Btn>
          <Btn id="00" onClick={() => handleNumber("00")} activeKey={activeKey}>
            00
          </Btn>
          <Btn id="." onClick={() => handleNumber(".")} activeKey={activeKey}>
            .
          </Btn>
          <Btn
            id="Enter"
            onClick={calculate}
            variant="equal"
            activeKey={activeKey}
          >
            =
          </Btn>
        </div>
      </div>
      {/* 3. 계산기 외부로 이동된 안내 문구 */}
      <div className="mt-8 w-full max-w-[340px] px-2 text-xs text-center text-gray-600 leading-relaxed">
        <div className="bg-white/50 backdrop-blur-sm p-4 rounded-2xl border border-gray-200 shadow-sm">
          {/* --- Amazon Associates Section (General Content Version) --- */}
          <div className="mt-8 p-6 rounded-2xl border-2 border-dashed border-[#BDAF99] bg-white/50 text-center">
            <p className="text-[12px] font-black text-[#4a4235] mb-3 uppercase tracking-[0.15em]">
              Daily Essentials for You
            </p>

            <a
              href="https://amzn.to/41qioas"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#BDAF99] hover:bg-[#e68a00] text-black font-black py-4 px-8 rounded-xl transition-all shadow-lg active:scale-95 text-[15px] uppercase"
            >
              Discover Today's Trending Items
            </a>

            <p className="mt-4 text-[10px] text-[#9c917f] italic leading-tight">
              As an Amazon Associate, I earn from qualifying purchases.
              <br />
              Support our free tools by checking out these amazing deals!
            </p>
          </div>
          📘 <strong className="text-gray-800">Calculation Standards</strong>
          <div className="mt-2 text-left space-y-1 inline-block mx-auto">
            <p>• All operations follow standard arithmetic rules.</p>
            <p>
              • Decimal results are rounded to two places at final calculation.
            </p>
            <p>• Division by zero returns "Error".</p>
            <p>• Intermediate results are displayed without rounding.</p>
          </div>
          <div className="mt-3 pt-3 border-t border-gray-300/50 italic text-[10px]">
            ⚠️ Disclaimer: This calculator is for educational purposes only.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 3. Button Component ---------------- */
interface BtnProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: "num" | "op" | "func" | "equal";
  id: string;
  activeKey: string | null;
  className?: string;
}

function Btn({
  children,
  onClick,
  variant = "num",
  id,
  activeKey,
  className,
}: BtnProps) {
  const isPressed =
    activeKey === id ||
    (id === "Enter" && (activeKey === "=" || activeKey === "Enter"));
  const styles = {
    num: "bg-[#d6dfe1] text-[#5c554a] shadow-[0_4px_0_0_#b2bfc2] hover:bg-[#c8d4d7]",
    op: "bg-[#d4a373] text-white shadow-[0_4px_0_0_#a67c52] hover:bg-[#e1b382]",
    func: "bg-[#dcd5c9] text-[#7a7265] shadow-[0_4px_0_0_#b8b0a2] hover:bg-[#d0c8ba]",
    equal:
      "bg-[#bc8a5f] text-white shadow-[0_4px_0_0_#8f6542] hover:bg-[#d4a373]",
  };

  return (
    <button
      onClick={onClick}
      style={{ fontSize: "20px" }}
      className={`relative h-14 w-full rounded-2xl font-bold transition-all duration-75 flex items-center justify-center focus:outline-none ${styles[variant]} ${
        isPressed
          ? "translate-y-[4px] shadow-none"
          : "active:translate-y-[4px] active:shadow-none"
      } ${className || ""}`}
    >
      {children}
    </button>
  );
}

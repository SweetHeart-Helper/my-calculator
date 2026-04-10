"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [fontSize, setFontSize] = useState(16); // ✅ 기본 폰트 크기를 16px로 설정
  const pathname = usePathname();

  useEffect(() => setMounted(true), []);

  // ✅ 추가: 폰트 크기가 바뀔 때마다 문서 전체의 변수(--dynamic-font-size)를 업데이트합니다.
  useEffect(() => {
    if (mounted) {
      document.documentElement.style.setProperty(
        "--dynamic-font-size",
        `${fontSize}px`,
      );
    }
  }, [fontSize, mounted]);

  // ✅ 중복을 제거하고 하나로 합친 조건문

  const isAdjustable =
    pathname.toLowerCase().includes("mortgage") ||
    pathname.toLowerCase().includes("article") ||
    pathname.toLowerCase().includes("post") ||
    pathname.includes("posts") ||
    pathname === "/";

  if (!mounted) return null;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--bg-main)]/95 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-4 h-20 flex items-center justify-between">
        {/* 1. 로고 영역: Toon을 별도 링크로 분리 */}
        {/* ✅ 1. 로고와 메뉴를 왼쪽으로 밀착 배치 */}
        <div className="flex items-center gap-3">
          {/* 1. 상호명 및 Toon (크기 축소 및 밀착) */}
          <div className="flex items-center gap-1">
            <Link
              href="/"
              className="text-xs font-bold opacity-70 hover:opacity-100 transition-opacity"
            >
              Finance
            </Link>
            <Link
              href="/comic-list"
              className="text-[var(--accent-blue)] font-black flex items-center gap-0.5 text-sm hover:scale-105 transition-transform"
            >
              <span className="text-base">🎬</span>
              Toon
            </Link>
          </div>

          {/* 2. Calc / Post 메뉴 (구분선 제거 및 간격 최적화) */}
          <div className="flex items-center gap-3 font-bold text-[10px] text-[var(--text-main)]">
            {/* 60행 근처: Calc 메뉴 수정 */}
            <Link
              href="/calc-list"
              className="flex flex-col items-center cursor-pointer hover:text-[var(--accent-blue)]"
            >
              <span>Calc</span>
              <span className="text-base leading-none">🧮</span>
            </Link>

            {/* 64행 근처: Post 메뉴 수정 */}
            <Link
              href="/article-list"
              className="flex flex-col items-center cursor-pointer hover:text-[var(--accent-blue)]"
            >
              <span>Post</span>
              <span className="text-base leading-none">📄</span>
            </Link>
          </div>
        </div>

        {/* 3. 오른쪽: 가로형 폰트 조절 및 테마 버튼 */}
        <div className="flex items-center gap-5">
          <div
            className={`flex items-center gap-3 text-sm font-black ${isAdjustable ? "opacity-100" : "opacity-100 pointer-events-none"}`}
          >
            {/* 노란색 계열(Amber) 적용: 남색 배경에서 대비가 가장 강함 */}
            <button
              onClick={() => setFontSize(fontSize + 2)}
              className="w-8 h-8 flex items-center justify-center rounded-full transition-all active:scale-90 active:bg-amber-400 active:text-navy-900 hover:bg-white/10"
            >
              A+
            </button>
            <button
              onClick={() => setFontSize(16)}
              className="w-8 h-8 flex items-center justify-center rounded-full transition-all active:scale-90 active:bg-amber-400 active:text-navy-900 hover:bg-white/10"
            >
              A
            </button>
            <button
              onClick={() => setFontSize(fontSize - 2)}
              className="w-8 h-8 flex items-center justify-center rounded-full transition-all active:scale-90 active:bg-amber-400 active:text-navy-900 hover:bg-white/10"
            >
              A-
            </button>
          </div>

          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="text-lg p-1.5 rounded-full bg-[var(--bg-card)] border border-[var(--border)]"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </div>
      </div>
    </nav>
  );
}

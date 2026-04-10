"use client";
import React from "react";
import Footer from "@/components/Footer";

export default function MDXLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen py-0 md:py-12 md:px-6 transition-colors duration-300">
      <article className="max-w-4xl mx-auto">
        {/* 'theme-card'는 globals.css에서 정의한 변수 배경색을 사용합니다 */}
        <div className="theme-card shadow-xl rounded-none md:rounded-3xl p-6 md:p-16 text-lg leading-loose">
          <div className="prose-slate dark:prose-invert">{children}</div>

          {/* 기존 footer와 hr 태그를 삭제합니다. (공통 Footer.tsx가 이 역할을 대신합니다) */}

          {/* ⚠️ 이 아래의 hr 및 footer 코드를 삭제해 주세요 */}
        </div>
      </article>
    </div>
  );
}

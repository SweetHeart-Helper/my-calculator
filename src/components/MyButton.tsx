// src/components/MyButton.tsx
"use client"; // 클릭 이벤트를 위해 필요합니다

import React from "react";

export default function MyButton({ children }: { children?: React.ReactNode }) {
  return (
    <button
      onClick={() => alert("MDX와 리액트 연결 성공!")}
      className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors shadow-md text-base"
    >
      {children || "연결 확인 버튼"}
    </button>
  );
}

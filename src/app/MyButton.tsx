"use client";

import React from "react";

export default function MyButton() {
  return (
    <button
      onClick={() => alert("연결 성공!")}
      className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
    >
      테스트 버튼
    </button>
  );
}

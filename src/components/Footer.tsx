"use client";

import Link from "next/link";
import React, { useState } from "react";
import ContactForm from "./ContactUs";

export default function Footer() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    // bg-[#121212] -> var(--bg-main) 또는 전용 변수로 교체
    // border-white/10 -> var(--border)로 교체
    <footer className="w-full bg-[var(--bg-main)] py-8 mt-auto border-t border-[var(--border)] transition-colors duration-300">
      <div className="w-full px-6">
        <nav className="flex justify-center gap-8 mb-6 text-[10px] font-black tracking-tighter text-[var(--text-main)]">
          <Link
            href="/"
            className="hover:text-[var(--accent-blue)] transition-colors"
          >
            HOME
          </Link>
          <Link
            href="/"
            className="hover:text-[var(--accent-blue)] transition-colors"
          >
            ABOUT
          </Link>
          <button
            onClick={() => setIsContactOpen(true)}
            className="hover:text-[var(--accent-blue)] transition-colors uppercase"
          >
            CONTACT US
          </button>
        </nav>

        <div className="text-center space-y-3">
          {/* Disclaimer: 투명도를 조절하여 보조 텍스트 느낌 유지 */}
          <p className="text-[9px] leading-tight max-w-2xl mx-auto text-[var(--text-sub)] opacity-70">
            ⚠️ All content and tools on this site are provided for informational
            purposes only.
          </p>

          <p className="text-[10px] font-bold tracking-tight uppercase text-[var(--text-main)]">
            © 2026 SweetHeart Helper Tools. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>

      {/* Contact Modal */}
      {isContactOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setIsContactOpen(false)}
        >
          <div
            className="relative w-full max-w-md bg-[var(--bg-card)] border-2 border-[var(--border)] rounded-[2.5rem] p-10 shadow-2xl animate-in fade-in zoom-in duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsContactOpen(false)}
              className="absolute top-6 right-8 text-[var(--text-main)] hover:scale-110 transition-transform font-bold text-2xl"
            >
              ✕
            </button>
            <ContactForm />
          </div>
        </div>
      )}
    </footer>
  );
}

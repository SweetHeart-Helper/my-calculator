"use client";

import React from "react";
import ArticleDisclaimer from "./ArticleDisclaimer";

/**
 * MortgageArticle: 15년 vs 30년 주택담보대출 비교 아티클
 * 모든 수치와 텍스트는 원본 소스를 기반으로 합니다.
 */
const MortgageArticle: React.FC = () => {
  // CSS 변수 기반 스타일 설정
  const styles = {
    container: {
      maxWidth: "900px",
      margin: "0 auto",
      padding: "40px 16px",
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      color: "var(--text-main)", // 고정색 #0f172a에서 변경
      fontSize: "var(--dynamic-font-size, 16px)",
    } as React.CSSProperties,
    header: {
      textAlign: "center" as const,
      marginBottom: "32px",
    },
    title: {
      fontSize: "1.75em",
      fontWeight: "bold",
      marginBottom: "16px",
      color: "var(--text-main)",
    },
    assumptions: {
      border: "1px solid var(--border)", // 고정색 #e2e8f0에서 변경
      borderRadius: "12px",
      padding: "20px",
      marginBottom: "24px",
      textAlign: "center" as const,
      color: "var(--text-main)",
      backgroundColor: "var(--bg-card)", // 다크모드 배경 추가
      opacity: 0.9,
    },
    comparisonGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
      gap: "20px",
      marginBottom: "28px",
    },
    card: {
      borderRadius: "14px",
      padding: "24px",
      border: "1px solid var(--border)",
      backgroundColor: "var(--bg-card)",
      boxShadow: "0 6px 16px rgba(0, 0, 0, 0.2)",
    },
    box: {
      border: "1px solid var(--border)",
      borderRadius: "12px",
      padding: "24px",
      marginBottom: "20px",
      backgroundColor: "var(--bg-card)",
    },
    button: {
      display: "block",
      width: "100%",
      maxWidth: "320px",
      margin: "40px auto 0",
      padding: "1em 1.25em",
      textAlign: "center" as const,
      fontSize: "1em",
      fontWeight: "700",
      color: "#ffffff",
      backgroundColor: "var(--accent-blue)", // 다크모드 대응 변수
      border: "none",
      borderRadius: "16px",
      cursor: "pointer",
      transition: "all 0.3s ease",
      boxShadow: "0 4px 15px rgba(0, 0, 0, 0.3)",
    },
  };

  return (
    <article style={styles.container}>
      <header style={styles.header}>
        <h2 style={styles.title}>
          📊 15-Year vs. 30-Year Mortgage (Side-by-Side Numbers)
        </h2>
        <div style={styles.assumptions}>
          <p style={{ margin: 0 }}>
            <strong>Assumptions:</strong> Home price: $300,000 · Interest rate:
            6% fixed
          </p>
        </div>
      </header>

      <div style={styles.comparisonGrid}>
        <div style={styles.card}>
          <h3 style={{ color: "#3b82f6", marginTop: 0, fontSize: "1.125em" }}>
            🟦 30-Year Mortgage
          </h3>
          <p style={{ color: "var(--text-main)", opacity: 0.8 }}>
            Monthly payment:{" "}
            <strong style={{ color: "var(--text-main)" }}>~$1,799</strong>
          </p>
          <p style={{ color: "var(--text-main)", opacity: 0.8 }}>
            Total paid over time:{" "}
            <strong style={{ color: "var(--text-main)" }}>~$647,000</strong>
          </p>
          <div
            style={{
              borderTop: "1px solid var(--border)",
              paddingTop: "10px",
              marginTop: "15px",
              color: "var(--text-main)",
              opacity: 0.8,
            }}
          >
            Total interest paid:{" "}
            <strong style={{ color: "var(--text-main)" }}>~$347,000</strong>
          </div>
        </div>

        <div style={styles.card}>
          <h3 style={{ color: "#22c55e", marginTop: 0, fontSize: "1.125em" }}>
            🟩 15-Year Mortgage
          </h3>
          <p style={{ color: "var(--text-main)", opacity: 0.8 }}>
            Monthly payment:{" "}
            <strong style={{ color: "var(--text-main)" }}>~$2,531</strong>
          </p>
          <p style={{ color: "var(--text-main)", opacity: 0.8 }}>
            Total paid over time:{" "}
            <strong style={{ color: "var(--text-main)" }}>~$455,000</strong>
          </p>
          <div
            style={{
              borderTop: "1px solid var(--border)",
              paddingTop: "10px",
              marginTop: "15px",
              color: "var(--text-main)",
              opacity: 0.8,
            }}
          >
            Total interest paid:{" "}
            <strong style={{ color: "var(--text-main)" }}>~$155,000</strong>
          </div>
        </div>
      </div>

      <section style={styles.box}>
        <h3
          style={{
            marginTop: 0,
            fontSize: "1.125em",
            color: "var(--text-main)",
          }}
        >
          ⚖️ What the Numbers Really Say
        </h3>
        <p
          style={{ color: "var(--text-main)", lineHeight: "1.6", opacity: 0.9 }}
        >
          Choosing a 30-year mortgage saves you about{" "}
          <strong style={{ color: "#ef4444" }}>$700 per month</strong>. But over
          time, it costs nearly{" "}
          <strong style={{ color: "#ef4444" }}>
            $190,000 more in interest
          </strong>
          .
        </p>
      </section>

      <section style={styles.box}>
        <h3
          style={{
            marginTop: 0,
            fontSize: "1.125em",
            color: "var(--text-main)",
          }}
        >
          🤔 The Real-World Question
        </h3>
        <p
          style={{ color: "var(--text-main)", lineHeight: "1.6", opacity: 0.9 }}
        >
          Can your monthly budget realistically handle a higher payment? And if
          it can—would you rather keep short-term flexibility, or long-term
          savings?
        </p>
      </section>

      <section style={styles.box}>
        <h3
          style={{
            marginTop: 0,
            fontSize: "1.125em",
            color: "var(--text-main)",
          }}
        >
          🧭 Final Thought (Your Decision)
        </h3>
        <p
          style={{ color: "var(--text-main)", lineHeight: "1.6", opacity: 0.9 }}
        >
          A 30-year mortgage is a <strong>cash flow strategy</strong>. A 15-year
          mortgage is an <strong>interest-minimization strategy</strong>.
        </p>
        <p
          style={{
            color: "var(--text-main)",
            lineHeight: "1.6",
            fontWeight: "500",
            marginTop: "12px",
          }}
        >
          The best choice isn’t what feels easiest today—it’s what aligns with
          your financial reality and goals.
        </p>
      </section>

      <footer style={{ marginTop: "40px", textAlign: "center" }}>
        <a
          href="#calc"
          className="article-button"
          style={{
            cursor: "pointer",
            textDecoration: "none",
            display: "inline-block",
          }}
        >
          Back to Calculator ↑
        </a>
      </footer>
      <ArticleDisclaimer />
    </article>
  );
};

export default MortgageArticle;
{
  /* --- Amazon Associates Section (Dark/Light Mode Ready) --- */
}
<div className="mt-10 p-6 rounded-[2rem] border border-[#BDAF99]/30 bg-[#E3DDCF]/20 dark:bg-[#BDAF99]/10 text-center">
  <p className="text-[11px] font-bold text-[#9c917f] dark:text-[#BDAF99] mb-4 uppercase tracking-widest opacity-80">
    Handpicked for You
  </p>

  <a
    href="https://amzn.to/41qioas"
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
</div>;

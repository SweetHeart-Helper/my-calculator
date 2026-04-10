import React from "react";

export default function ArticleDisclaimer() {
  return (
    <div className="disclaimer-container">
      <style jsx>{`
        .disclaimer-container {
          margin-top: 50px;
          padding: 24px 16px;
          border-top: 1px solid var(--border);
          text-align: center;
        }
        .disclaimer-text {
          font-size: 11px;
          line-height: 1.6;
          color: var(--text-main);
          opacity: 0.6;
          max-width: 700px;
          margin: 0 auto;
        }
      `}</style>
      <p className="disclaimer-text">
        ⚠️ This content is for informational purposes only and does not
        constitute financial, legal, or professional advice. It should not be
        considered a recommendation to invest, borrow, or make any financial
        decisions. Results and outcomes may vary based on individual
        circumstances.
      </p>
    </div>
  );
}

"use client";

import React, { useEffect, useRef } from "react";

// 1. 데이터 규격 정의
interface ComicPanel {
  panelId: number;
  character: "alex" | "ben" | "panel-5";
  title: string;
  imagePath: string;
  speechText: string;
  tailPosition: "left" | "right" | "none";
  tailOffset?: number | number[];
  tailType?: "speak" | "think";
}

interface MortgageComicsProps {
  data: {
    panels: ComicPanel[];
    footer?: {
      title: string;
      description: string;
    };
  };
}

export default function MortgageComics({ data }: MortgageComicsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // 2. 애니메이션 로직
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelector(".panel-title")?.classList.add("active");
            const bubbles = entry.target.querySelectorAll(".speech-bubble");
            bubbles.forEach((bubble, index) => {
              setTimeout(
                () => bubble.classList.add("active"),
                300 + index * 200,
              );
            });
          }
        });
      },
      { threshold: 0.2 },
    );

    const panels = containerRef.current?.querySelectorAll(".panel");
    panels?.forEach((p) => observer.observe(p));
    return () => observer.disconnect();
  }, [data]);

  if (!data?.panels) return null;

  return (
    <>
      <style>{`
  @import url('https://fonts.googleapis.com/css2?family=Bangers&family=Comic+Neue:wght@400;700&display=swap');
  
  /* 1. 배경은 캐릭터 색상을 유지하되, 글자색은 시스템을 따릅니다 */
  .comic-body { 
    font-family: 'Comic Neue', cursive; 
    padding-bottom: 50px; 
    width: 100%; 
    color: var(--foreground); /* 시스템 글자색 상속 */
  }
  
  .comic-container { max-width: 600px; margin: 0 auto; padding: 20px; overflow-x: hidden; }
  
  /* 2. 캐릭터별 배경색 (다크모드에서도 이 색상은 유지됩니다) */
  .panel { 
    border: 4px solid black; 
    margin-bottom: 60px; 
    display: flex; 
    flex-direction: column; 
    position: relative; 
    border-radius: 20px; 
    box-shadow: 10px 10px 0px rgba(0,0,0,0.2); 
    overflow: hidden; 
  }
  .panel.alex { background-color: #E3F2FD !important; }
  .panel.ben  { background-color: #F1F8E9 !important; }
  .panel.panel-5 { background-color: #FFF3E0 !important; }

  /* 3. 패널 내부의 글자색 강제 설정 */
  /* 캐릭터 배경이 밝은 계열이므로, 다크모드에서도 글자가 너무 하얗게 뜨지 않도록 조절합니다 */
  .panel p, .panel h2 {
    color: #000 !important; /* 배경이 파스텔톤이므로 글자는 검정색 계열이 가장 잘 보입니다 */
  }

  .panel-title { text-align: center; opacity: 0; transform: translateY(10px); transition: 0.6s ease-out; margin-top: 30px; margin-bottom: 10px; z-index: 10; }
  .panel-title.active { opacity: 1; transform: translateY(0); }
  .panel-title h2 { font-family: 'Bangers', cursive; background: white !important; display: inline-block; padding: 8px 25px; font-size: 20px; border: 3px solid #000; }
  
  .content-layout { display: flex; flex-direction: column; align-items: center; padding: 15px 20px 30px; }
  
  .speech-bubble { 
    width: 90%; 
    max-width: 480px; 
    margin: 40px auto 30px auto; 
    padding: 20px 25px; 
    border: 3px solid #000; 
    border-radius: 20px; 
    background: white !important; 
    opacity: 0; 
    transform: translateY(40px); 
    transition: opacity 0.6s ease-out, transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1); 
    z-index: 10; 
    position: relative; 
  }
  .speech-bubble.active { opacity: 1 !important; transform: translateY(0) !important; }
  .speech-bubble p { margin: 0; line-height: 1.6; text-align: center; font-weight: 600; font-size: 1.125em; white-space: pre-line; }
  
  .comic-image { width: 100%; max-width: 480px; height: auto; border: 2px solid #000; display: block; margin: 0 auto; }
`}</style>

      <div className="comic-body">
        <div className="comic-container" ref={containerRef}>
          {data.panels.map((panel) => {
            const offsetValue = Array.isArray(panel.tailOffset)
              ? panel.tailOffset[0]
              : (panel.tailOffset ?? 50);
            const positionClass =
              (panel.tailPosition as string) === "mixed"
                ? "left"
                : panel.tailPosition;

            return (
              <section
                key={panel.panelId}
                className={`panel ${panel.character}`}
              >
                <div className="panel-title">
                  <h2>{panel.title}</h2>
                </div>
                <div className="content-layout">
                  <div
                    style={{
                      width: "100%",
                      maxWidth: "480px",
                      margin: "10px 0",
                    }}
                  >
                    {(panel as any).avatars &&
                    (panel as any).avatars.length > 0 ? (
                      panel.speechText
                        .split("\n")
                        .map((line: string, index: number) => {
                          const parts = line.split(":");
                          const text =
                            parts.length > 1
                              ? parts.slice(1).join(":").trim()
                              : line;
                          const currentAvatar =
                            (panel as any).avatars[index] ||
                            (panel as any).avatars[0];

                          return (
                            <div
                              key={index}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "10px",
                                marginBottom: "8px",
                              }}
                            >
                              <img
                                src={currentAvatar}
                                style={{
                                  /* 💡 1.5em에서 2.2em 정도로 키우면 글자보다 확실히 커져서 이쁩니다 */
                                  width: "2.2em",
                                  height: "2.2em",
                                  borderRadius: "50%",
                                  border: "2px solid #000", // 선 두께도 살짝 키우면 더 만화 같아요
                                  flexShrink: 0,
                                }}
                                alt="avatar"
                              />
                              <p
                                style={{
                                  margin: 0,
                                  fontWeight: 700,
                                  fontSize: "1em",
                                  lineHeight: "1.4",
                                  color: "inherit", // 💡 다크/라이트 모드 자동 대응
                                }}
                              >
                                {text}
                              </p>
                            </div>
                          );
                        })
                    ) : (panel as any).avatarPath ? (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "15px",
                          marginBottom: "15px",
                        }}
                      >
                        <img
                          src={(panel as any).avatarPath}
                          style={{
                            width: "1.5em",
                            height: "1.5em",
                            borderRadius: "50%",
                            border: "1px solid var(--border-color, #000)",
                          }}
                          alt="icon"
                        />
                        <p
                          style={{
                            margin: 0,
                            fontWeight: 700,
                            whiteSpace: "pre-line",
                            color: "inherit",
                          }}
                        >
                          {panel.speechText.replace(/\\n/g, "\n")}
                        </p>
                      </div>
                    ) : (
                      <div
                        className={`speech-bubble ${positionClass} ${panel.tailType ?? "speak"}`}
                        style={
                          {
                            "--tail-offset": `${offsetValue}%`,
                          } as React.CSSProperties
                        }
                      >
                        <p>{panel.speechText.replace(/\\n/g, "\n")}</p>
                      </div>
                    )}
                  </div>

                  <img
                    src={panel.imagePath}
                    alt={panel.title}
                    className="comic-image"
                  />
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {data.footer && (
        <div
          className="comic-footer"
          style={{
            textAlign: "center",
            padding: "10px 20px 60px",
            margin: "0 auto",
            maxWidth: "600px",
          }}
        >
          <h3
            style={{
              fontFamily: "Bangers, cursive",
              fontSize: "28px",
              marginBottom: "15px",
            }}
          >
            {data.footer.title}
          </h3>
          <p style={{ fontSize: "1.125em", opacity: 0.8 }}>
            {data.footer.description}
          </p>
          {/* Disclaimer Section */}
          <div className="disclaimer-container">
            <p className="disclaimer-text text-[9px] leading-tight max-w-2xl mx-auto">
              ⚠️ The figures and scenarios shown in this comic are simplified
              simulation examples for illustrative purposes only and may differ
              from actual market conditions. This content is provided for
              informational purposes only and does not constitute financial,
              legal, or professional advice. It should not be considered a
              recommendation to invest, borrow, or make any financial decisions.
              Actual results may vary depending on factors such as interest
              rates, market conditions, taxes, regulations, and individual
              circumstances. We do not guarantee the accuracy, completeness, or
              reliability of this information. Please consult a qualified
              professional before making any financial or investment decisions.
            </p>
          </div>
        </div>
      )}
    </>
  );
}

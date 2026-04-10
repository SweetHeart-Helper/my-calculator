import React from "react";
import "./globals.css";
import Footer from "../components/Footer";

// 이 부분의 경로가 실제 파일 위치와 일치해야 합니다.
import Navbar from "../components/Navbar";
import { ThemeProvider } from "../components/ThemeProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className="antialiased bg-[var(--bg-page)] text-[var(--text-main)] transition-colors duration-300">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {/* 2. 전체를 감싸는 Flex 컨테이너 추가 (바닥 밀착용) */}
          <div className="flex flex-col min-h-screen w-full m-0 p-0">
            <Navbar />
            {/* 3. 메인 콘텐츠 영역이 남은 공간을 모두 차지하도록 flex-grow 적용 */}
            <main className="flex-grow w-full">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

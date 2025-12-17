import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ATEANS Unreal Engine 5 Bootcamp",
  description: "실사형 3D 언리얼 엔진 5 집중 과정 부트캠프 랜딩 페이지",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}

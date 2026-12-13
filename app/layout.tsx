import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileBar } from "@/components/layout/MobileBar";
import { site } from "@/lib/content";
import { ogImage } from "@/lib/og";
import { JsonLd } from "@/components/JsonLd";
import { siteGraph } from "@/lib/structured-data";
import "./globals.css";

// 치수 숫자 · 영문 라벨 전용 (한글은 Pretendard)
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-plex-mono",
});


export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  keywords: site.keywords,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "business",
  alternates: {
    canonical: "/",
    types: { "text/plain": [{ url: "/llms.txt", title: `${site.name} 업체 정보 (AI용 요약)` }] },
  },
  formatDetection: { telephone: true, email: false, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  // 구글 검색 결과 파비콘은 48px 배수 권장 → ico(16·32·48) + png(48·192)
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: site.url,
    siteName: site.name,
    title: site.shareTitle,
    description: site.shareDescription,
    images: [ogImage],
  },
  // 제목·설명·이미지는 페이지별 og 태그를 그대로 쓴다 (여기서 지정하면 모든 페이지가 홈 제목으로 고정됨)
  twitter: { card: "summary_large_image" },
  verification: {
    ...(site.verification.google && { google: site.verification.google }),
    ...(site.verification.naver && { other: { "naver-site-verification": site.verification.naver } }),
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f3ec",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={plexMono.variable}>
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="font-sans antialiased">
        <JsonLd data={siteGraph()} />
        <MotionProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <MobileBar />
        </MotionProvider>
      </body>
    </html>
  );
}

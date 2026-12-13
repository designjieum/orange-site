"use client";

import { useState } from "react";

/**
 * 서버(Cloudflare Functions)가 최신 글로 다시 채우는 자리.
 * 빌드 때는 html(처음 데이터)로 그리고, 브라우저에서는 이미 받은 HTML을 한 번만 읽어
 * React가 그 내용을 덮어쓰지 않게 한다 (화면 = 서버가 보낸 최신 글).
 */
export function DynamicHtml({ slot, html, className }: { slot: string; html: string; className?: string }) {
  const id = `slot-${slot}`;
  const [current] = useState(() => (typeof document !== "undefined" ? (document.getElementById(id)?.innerHTML ?? html) : html));
  return <div id={id} data-slot={slot} className={className} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: current }} />;
}

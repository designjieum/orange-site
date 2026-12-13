import { site } from "@/lib/content";

/**
 * 로고 마크 — 원본 로고(C + O + 호박색 점)를 벡터로 다시 그린 것.
 * 원본 비율을 유지하므로 크기만 className으로 조정한다.
 */
export function LogoMark({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 325 266"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {/* C */}
      <path
        d="M135 74H95a95 95 0 0 0 0 190h50v-48H95a47 47 0 0 1 0-94h40z"
        fill="var(--color-teal)"
      />
      {/* 호박색 점 */}
      <rect x="145" y="214" width="48" height="50" fill="var(--color-amber)" />
      {/* O */}
      <circle cx="235" cy="88" r="70" fill="none" stroke="var(--color-teal)" strokeWidth="36" />
    </svg>
  );
}

/** 헤더 · 푸터용 로고: 마크 + 한글 상호 + 카테고리 */
export function Logo({ tone = "ink" }: { tone?: "ink" | "paper" }) {
  const text = tone === "ink" ? "text-ink" : "text-paper";
  return (
    <span className="inline-flex items-center gap-3">
      <LogoMark className="h-8 w-auto shrink-0" />
      <span className="flex flex-col gap-1.5">
        <span className={`trim text-[1.0625rem] font-extrabold tracking-[-0.02em] ${text}`}>{site.name}</span>
        <span
          className={`trim text-[0.75rem] font-semibold tracking-[0.02em] ${
            tone === "ink" ? "text-teal-deep" : "text-teal"
          }`}
        >
          {site.category}
        </span>
      </span>
    </span>
  );
}

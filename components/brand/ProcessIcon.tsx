import type { ProcessIconKey } from "@/lib/content";

/** 진행과정 5단계 도면 아이콘 — ServiceIcon과 같은 선 규칙(1.5, 각진 끝), 24 그리드 */
const paths: Record<ProcessIconKey, React.ReactNode> = {
  // 상담·견적: 말풍선 안에 사진(산 + 해)
  consult: (
    <>
      <path d="M3 4h18v12H9l-4 4v-4H3z" />
      <path d="M6 13l3.5-3.5L12 12l2-2 4 3" />
      <circle cx="15.5" cy="7.5" r="1" />
    </>
  ),
  // 현장 실측: 치수선 + 양끝 눈금 + 줄자
  measure: (
    <>
      <path d="M3 6v4M21 6v4M3 8h18" />
      <path d="M3 14h18v6H3z" />
      <path d="M7 14v3M11 14v2M15 14v3M19 14v2" />
    </>
  ),
  // 디자인 시안: 대지(시안지) + 펜
  design: (
    <>
      <path d="M3 3h12v18H3z" />
      <path d="M6 8h6M6 12h4" />
      <path d="M18 4l3 3-8 8-4 1 1-4z" />
    </>
  ),
  // 제작: 작업대 위 판재 + 망치
  make: (
    <>
      <path d="M2 18h20v3H2z" />
      <path d="M12 2l6 6-3 3-6-6z" />
      <path d="M12 9l-6 6" />
    </>
  ),
  // 시공·A/S: 벽에 단 간판 + 기대 놓은 사다리
  install: (
    <>
      <path d="M3 2v20" />
      <path d="M3 5h7v6H3" />
      <path d="M11 22l4-19M17 22l4-19" />
      <path d="M14 8h6M12.9 13h6M11.8 18h6" />
    </>
  ),
};

export function ProcessIcon({ name, className = "" }: { name: ProcessIconKey; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden
      className={className}
    >
      {paths[name]}
    </svg>
  );
}

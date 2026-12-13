import type { ServiceKey } from "@/lib/content";

/**
 * 서비스 9종 도면 아이콘 (직접 그린 인라인 SVG).
 * 48 그리드, 선 1.5, 각진 끝처리로 통일한다. 색은 currentColor.
 */
const paths: Record<ServiceKey, React.ReactNode> = {
  // 채널간판: 입체 글자 박스 + 깊이선 + LED
  channel: (
    <>
      <path d="M10 14h20v24H10z" />
      <path d="M10 14l6-5h20l-6 5M36 9v24l-6 5" />
      <circle cx="16" cy="21" r="1" />
      <circle cx="24" cy="21" r="1" />
      <circle cx="16" cy="31" r="1" />
      <circle cx="24" cy="31" r="1" />
      <path d="M6 42h36" strokeDasharray="2 3" />
    </>
  ),
  // 천갈이: 틀은 그대로, 앞면 판만 빼서 교체
  refacing: (
    <>
      <path d="M5 12h30v20H5z" />
      <path d="M13 18h30v20H13z" strokeDasharray="3 2.5" />
      <path d="M38 6l4 0 0 4M42 6l-6 6" />
    </>
  ),
  // 갈바·플렉스: 넓은 판 + 글자 줄 + 고정 브래킷
  galva: (
    <>
      <path d="M4 16h40v18H4z" />
      <path d="M10 23h18M10 28h12" />
      <path d="M12 16V10M36 16V10M8 10h32" />
    </>
  ),
  // 현수막: 천 + 아일렛 + 묶는 줄
  banner: (
    <>
      <path d="M8 15h32v16H8z" />
      <circle cx="11" cy="18" r="1" />
      <circle cx="37" cy="18" r="1" />
      <circle cx="11" cy="28" r="1" />
      <circle cx="37" cy="28" r="1" />
      <path d="M11 18L4 10M37 18l7-8M11 28l-7 8M37 28l7 8" />
    </>
  ),
  // 시트·실사출력: 유리창 + 붙이는 시트(모서리 벗겨짐)
  sheet: (
    <>
      <path d="M9 6h30v36H9z" />
      <path d="M15 14h18v14l-6 6H15z" />
      <path d="M33 28h-6v6" />
      <path d="M15 38h12" strokeDasharray="2 3" />
    </>
  ),
  // 지주간판: 기둥 + 상단 사인 박스 + 기초
  pole: (
    <>
      <path d="M14 6h20v14H14z" />
      <path d="M24 20v22M16 42h16" />
      <path d="M19 11h10M19 15h6" />
    </>
  ),
  // 아크릴·스카시: 벽에서 띄운 입체 글자 + 볼트
  acrylic: (
    <>
      <path d="M6 8v32" strokeDasharray="2 3" />
      <path d="M14 14h12v20H14z" />
      <path d="M30 14h12v20H30z" />
      <path d="M6 18h8M6 30h8" />
      <circle cx="36" cy="19" r="1" />
      <circle cx="36" cy="29" r="1" />
    </>
  ),
  // 어닝: 벽 + 기울어진 천막 + 줄무늬
  awning: (
    <>
      <path d="M4 10h40" />
      <path d="M8 10l-4 14h40l-4-14" />
      <path d="M16 10l-2 14M24 10v14M32 10l2 14" />
      <path d="M10 24v14M38 24v14" strokeDasharray="2 3" />
    </>
  ),
  // 인쇄물: 전단 + 뒤 겹침 + 명함
  print: (
    <>
      <path d="M16 6h20v28H16z" />
      <path d="M12 10v28h20" />
      <path d="M21 13h10M21 18h10M21 23h6" />
      <path d="M28 32h16v10H28z" />
    </>
  ),
};

export function ServiceIcon({ name, className = "" }: { name: ServiceKey; className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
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

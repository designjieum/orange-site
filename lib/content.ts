/**
 * 사이트의 모든 문구 · 연락처 · 링크 · 이미지 경로를 관리하는 파일입니다.
 * 이 파일만 수정하면 전체 페이지에 반영됩니다.
 * [확인 필요] 표시가 있는 값은 사장님께 받은 실제 정보로 교체해 주세요.
 */

/* ---------- 검색 결과 글자 수 (네이버 서치어드바이저 기준) ---------- */
// 페이지 제목 40자 이내, 페이지 설명 80자 이내
export const META_LIMIT = { title: 40, description: 80 };

// 최신 사례 이름을 넣는 설명: 80자를 넘지 않는 만큼만 사례 이름을 넣는다
function fitList(build: (list: string) => string, items: string[]): string {
  for (let n = items.length; n > 0; n--) {
    const text = build(items.slice(0, n).join(", "));
    if (text.length <= META_LIMIT.description) return text;
  }
  return "";
}

// 후보 중 글자 수 안에 드는 첫 문구 (모두 넘으면 마지막 후보)
function firstFit(max: number, candidates: string[]): string {
  return candidates.find((c) => c.length <= max) ?? candidates[candidates.length - 1];
}

/* ---------- 기본 정보 ---------- */
export const site = {
  name: "오렌지애드컴퍼니",
  shortName: "오렌지애드",
  category: "간판 · 현수막 · 인쇄물",
  // 검색 결과 제목 (40자 이내)
  title: "양주 간판 제작·시공 오렌지애드컴퍼니 | 남양주·서울·경기·인천",
  // 검색 결과 설명 (80자 이내. 앞쪽에 지역·업종·핵심 행동을 넣는다)
  description:
    "양주 간판 제작·시공 오렌지애드컴퍼니. 채널간판·천갈이·갈바·어닝·현수막·인쇄물, 서울·경기·인천 시공. 사진을 카톡으로 보내면 당일 회신해요.",
  // 카카오톡·SNS 공유 시 제목/설명
  shareTitle: "가게 앞 사진 한 장이면, 간판 견적이 시작돼요 | 오렌지애드컴퍼니",
  shareDescription: "양주·동두천·남양주·구리·의정부, 서울·경기·인천 간판 제작 시공. 사진을 카톡으로 보내주시면 당일 회신해 드려요.",
  // 검색·AI 요약에 쓰는 한 줄 소개 (구조화 데이터 · llms.txt)
  summary:
    "경기 양주시에 있는 간판·현수막·인쇄물 제작 시공 업체입니다. 양주·동두천·남양주·구리·의정부를 중심으로 서울·경기·인천과 전국 어디든 상담 후 출장 시공합니다. 가게 정면 사진을 카카오톡으로 보내면 당일 예상 견적을 안내하고, 견적은 무료입니다.",
  url: "https://orangead.co.kr",
  alternateNames: ["Orange AD", "Orange.AD", "오렌지애드", "OrangeAD"],
  // 로고 이미지 (검색 결과·구조화 데이터용, 정사각형)
  logo: "/icon-192.png",
  // 공유 이미지를 바꿀 땐 파일명도 바꿔야 카카오톡 등에 저장된 예전 이미지가 갱신됩니다 (og-4 → og-5 …)
  ogImage: { src: "/images/og-4.jpg", alt: "치수선이 표시된 상가 간판 사진과 \"가게 앞 사진 한 장이면, 간판 견적이 시작돼요.\" 문구, 오렌지애드컴퍼니 로고, 시공 지역과 전화번호" },
  keywords: [
    "양주 간판",
    "옥정 간판",
    "동두천 간판",
    "남양주 간판",
    "구리 간판",
    "의정부 간판",
    "민락동 간판",
    "경기 북부 간판",
    "서울 간판",
    "경기 간판",
    "인천 간판",
    "간판 업체",
    "간판집",
    "간판 제작",
    "간판 시공",
    "간판 견적",
    "간판 가격",
    "가게 간판",
    "LED 간판",
    "채널간판",
    "간판 천갈이",
    "갈바간판",
    "플렉스 간판",
    "지주간판",
    "아크릴 스카시",
    "어닝",
    "현수막 제작",
    "시트 실사출력",
    "전단지 인쇄",
    "명함 제작",
    "개업 간판",
    "간판 교체",
  ],
  verification: {
    google: "",
    naver: "de691d6b98bd81436de08a32d399212f89ea8c34",
  },
};

export const contact = {
  phone: "010-2416-5009",
  tel: "tel:01024165009",
  // 카카오톡 오픈채팅 → 첫 화면에서 '1:1 채팅하기'를 눌러 연결
  kakao: "https://open.kakao.com/o/s9Texbmf",
  hours: "매일 09:00 – 18:00",
  reply: "당일 회신 (현장 작업 중이면 저녁에 회신)",
  email: "blue1170@naver.com",
};

export const social = [
  { key: "blog", label: "네이버 블로그", href: "https://blog.naver.com/blue1170" },
  { key: "instagram", label: "인스타그램", href: "https://www.instagram.com/o_range5009" },
] as const;

export const business = {
  companyName: "오렌지애드컴퍼니",
  ceo: "김미경",
  registrationNo: "820-19-01536",
  // 사이트 전체에서 이 표기로 통일
  address: "경기 양주시 고원2나길 40 1층 오렌지애드컴퍼니",
  addressParts: { region: "경기도", locality: "양주시", street: "고원2나길 40 1층" },
  areaServed: ["양주", "동두천", "남양주", "구리", "의정부", "서울", "경기", "인천"],
  openingHours: { opens: "09:00", closes: "18:00" },
};

/* ---------- 서비스 9종 (키는 주소와 게시판 분류에 함께 쓰입니다) ---------- */
export type ServiceKey =
  | "channel"
  | "refacing"
  | "galva"
  | "banner"
  | "sheet"
  | "pole"
  | "acrylic"
  | "awning"
  | "print";

export const services: {
  key: ServiceKey;
  no: string;
  name: string;
  group: "sign" | "print";
  summary: string;
}[] = [
  { key: "channel", no: "01", name: "채널간판", group: "sign", summary: "글자 하나하나에 불이 들어오는 입체 간판이에요." },
  { key: "refacing", no: "02", name: "간판 천갈이", group: "sign", summary: "틀은 그대로 두고, 앞면만 새로 바꿔요." },
  { key: "galva", no: "03", name: "갈바·플렉스 간판", group: "sign", summary: "넓은 판 위에 상호를 올려 멀리서도 한눈에 읽혀요." },
  { key: "banner", no: "04", name: "현수막", group: "sign", summary: "오픈·행사 날짜에 맞춰 걸 수 있게 만들어요." },
  { key: "sheet", no: "05", name: "시트·실사출력", group: "sign", summary: "유리창, 벽, 문에 붙이는 글씨와 그림이에요." },
  { key: "pole", no: "06", name: "지주간판", group: "sign", summary: "건물 앞에 세워서 길에서도 보이게 해요." },
  { key: "acrylic", no: "07", name: "아크릴·스카시", group: "sign", summary: "실내 벽과 카운터에 다는 입체 글자예요." },
  { key: "awning", no: "08", name: "어닝", group: "sign", summary: "가게 앞에 그늘을 만들고 입구를 또렷하게 해요." },
  { key: "print", no: "09", name: "인쇄물", group: "print", summary: "간판과 같은 색으로 전단지·명함·스티커까지 맞춰요." },
];

/* 시공사례 분류: 서비스 9종 + 기타 (기타는 서비스 페이지 없이 사례 분류에만 사용) */
export type WorkTypeKey = ServiceKey | "etc";
export const workTypes: { key: WorkTypeKey; name: string }[] = [
  ...services.map((s) => ({ key: s.key as WorkTypeKey, name: s.name })),
  { key: "etc", name: "기타" },
];

/* ---------- 지역 (지역 페이지가 있는 곳) ---------- */
export type RegionKey = "yangju" | "dongducheon" | "namyangju" | "guri" | "uijeongbu";

export const regions: { key: RegionKey; name: string }[] = [
  { key: "yangju", name: "양주" },
  { key: "dongducheon", name: "동두천" },
  { key: "namyangju", name: "남양주" },
  { key: "guri", name: "구리" },
  { key: "uijeongbu", name: "의정부" },
];

/** 시공사례 분류용 지역: 지역 페이지가 있는 5곳 + 그 밖의 넓은 지역. null 은 '기타' */
export type AreaKey = RegionKey | "seoul" | "gyeonggi" | "incheon";
export const areas: { key: AreaKey; name: string }[] = [
  ...regions,
  { key: "seoul", name: "서울" },
  { key: "gyeonggi", name: "경기" },
  { key: "incheon", name: "인천" },
];
export const isRegionKey = (k: string | null | undefined): k is RegionKey => !!k && regions.some((r) => r.key === k);

/* ---------- 헤더 메뉴 ---------- */
export type NavItem = {
  label: string;
  href: string;
  groups?: { title: string; links: { label: string; href: string }[] }[];
};

export const nav = {
  items: <NavItem[]>[
    {
      label: "서비스",
      href: "/services",
      groups: [
        {
          title: "간판",
          links: services.filter((s) => s.group === "sign").map((s) => ({ label: s.name, href: `/services/${s.key}` })),
        },
        {
          title: "인쇄",
          links: services.filter((s) => s.group === "print").map((s) => ({ label: s.name, href: `/services/${s.key}` })),
        },
      ],
    },
    {
      label: "시공사례",
      href: "/works",
      groups: [
        { title: "지역별", links: regions.map((r) => ({ label: `${r.name} 간판`, href: `/works/${r.key}` })) },
        { title: "종류별", links: workTypes.map((t) => ({ label: t.name, href: `/works/type/${t.key}` })) },
      ],
    },
    { label: "진행과정", href: "/process" },
    { label: "문의하기", href: "/contact" },
    { label: "자주묻는질문", href: "/faq" },
  ],
  allLabel: { services: "서비스 전체 보기", works: "시공사례 전체 보기" },
  cta: { label: "카톡 견적", href: "/contact" },
  menuOpen: "메뉴 열기",
  menuClose: "메뉴 닫기",
};

/* ---------- 모바일 하단 고정 바 ---------- */
export const mobileBar = {
  primary: { label: "사진 보내고 견적 확인", href: "/contact" },
  phone: { label: `전화 상담 ${contact.phone}`, href: contact.tel },
};

/* ---------- 메인 · 히어로 ---------- */
export const hero = {
  regionsLabel: regions.map((r) => r.name).join(" · "),
  title: ["가게 앞 사진 한 장이면,", "간판 견적이 시작돼요."],
  description: "채널간판부터 현수막·인쇄물까지, 보내주신 날 회신해 드려요.",
  primaryCta: { label: "카톡으로 사진 보내고 견적 확인하기", href: "/contact" },
  phoneCta: { label: "급하시면 전화", value: contact.phone, href: contact.tel },
  /*
   * 이미지 속 간판 자리(치수선이 둘러싸는 영역). 값은 이미지 가로·세로 대비 비율(0~1).
   * 이미지를 교체하면 간판 위치에 맞게 이 값만 조정하세요.
   */
  image: {
    desktop: {
      src: "/images/home/hero-bg.webp",
      width: 2400,
      height: 1350,
      focusX: 0.5, // object-position 가로
      focusY: 0.4, // object-position 세로
      sign: { x: 0.383, y: 0.126, w: 0.545, h: 0.155 }, // 실측: 간판 판 테두리 기준
    },
    mobile: {
      src: "/images/home/hero-bg-mobile.webp",
      width: 1080,
      height: 810,
      focusX: 0.5,
      focusY: 0.5,
      sign: { x: 0.037, y: 0.173, w: 0.926, h: 0.224 },
    },
    alt: "낮에 정면에서 본 상가 1층 매장과 외벽 간판",
  },
  // 치수선 라벨 (장식용 표기)
  dimension: { width: "W 4,200", height: "H 600" },
};

/* ---------- 메인 · 걱정 3가지에 바로 답하기 ---------- */
export const worries = {
  title: "간판 알아볼 때 제일 많이 물어보시는 세 가지.",
  items: [
    {
      no: "Q1",
      question: "견적이 얼마예요?",
      answer: "가게 정면 사진을 보내주시면, 그날 바로 예상 견적을 알려드려요.",
    },
    {
      no: "Q2",
      question: "얼마나 걸려요?",
      answer: "보통 디자인 확정 후 3~5일이면 제작·시공까지 끝나요.",
    },
    {
      no: "Q3",
      question: "지금 간판 다시 쓸 수 있어요?",
      answer: "틀 상태가 괜찮으면 재사용해서 비용을 아낄 수 있어요. 사진으로 바로 확인해 드려요.",
    },
  ],
  more: { label: "질문 더 보기", href: "/faq" },
};

/* ---------- 메인 · 서비스 9종 ---------- */
export const servicesSection = {
  label: "서비스 9종",
  title: "간판부터 현수막, 명함까지 한 곳에서 맞춰요.",
  description: "크게 보여드린 두 가지는 가게 오픈·리뉴얼 때 가장 많이 찾으시는 작업이에요.",
  featured: ["channel", "refacing"] as ServiceKey[],
  more: { label: "서비스 전체 보기", href: "/services" },
  // 작은 카드 7개 뒤 빈칸을 채우는 상담 카드 (페이지 중간 CTA)
  helpCard: {
    title: "어떤 간판이 맞을지 모르겠다면?",
    text: "가게 사진을 보내주시면 위치와 예산에 맞는 종류를 골라 알려드려요.",
    cta: { label: "사진 보내고 추천받기", href: "/contact" },
  },
};

/* ---------- 시공사례 (초기 데이터: 기존 홈페이지 실사 12장) ----------
 * 게시판을 연결하면 관리자에서 올린 글이 이 자리를 대신한다.
 * regionKey: 지역 페이지가 있는 5곳 또는 서울·경기·인천, 그 밖은 null (기타)
 * types: 서비스 9종 키, 9종에 없는 작업은 "etc"(기타)
 * pinned: 메인 고정 (날짜와 상관없이 탭 맨 앞). 정렬은 발행일 최신순
 */
export type Work = {
  id: string;
  regionKey: AreaKey | null;
  place: string;
  business: string;
  work: string;
  types: WorkTypeKey[];
  pinned?: boolean;
  image: WorkImage; // 대표 사진 (목록·카드)
  photos?: WorkImage[]; // 상세 페이지에 함께 보여줄 사진 (대표 포함)
  date?: string; // 시공일 YYYY-MM-DD (모를 때는 비움)
  body?: string; // 짧은 설명 (선택)
};
export type WorkImage = { src: string; alt: string; width: number; height: number };

const workImage = (n: string, alt: string) => ({ src: `/images/works/work-${n}.webp`, alt, width: 900, height: 1200 });

/** 처음 사례 (D1로 옮기기 전 · Functions가 없을 때 대신 보여줄 내용). 번호는 D1 글 번호와 같다. 큰 번호 = 최신 */
export const seedWorks: Work[] = [
  { id: "12", regionKey: "yangju", place: "양주", business: "돈카츠", work: "LED 채널간판", types: ["channel"], image: workImage("01", "양주 돈카츠 매장의 LED 채널간판") },
  { id: "11", regionKey: "yangju", place: "양주 옥정동", business: "케이크", work: "어닝 + 간판", types: ["awning"], image: workImage("05", "양주 옥정동 케이크 매장의 어닝과 간판") },
  { id: "10", regionKey: "yangju", place: "양주 옥정동", business: "애견", work: "갈바간판", types: ["galva"], image: workImage("08", "양주 옥정동 애견 매장의 갈바간판") },
  { id: "9", regionKey: "yangju", place: "양주", business: "부동산", work: "갈바간판", types: ["galva"], image: workImage("11", "양주 부동산의 노란색 갈바간판") },
  { id: "8", regionKey: "yangju", place: "양주", business: "공장", work: "알루미늄 간판", types: ["etc"], image: workImage("10", "양주 공장 건물 입구의 알루미늄 간판") },
  { id: "7", regionKey: "dongducheon", place: "동두천", business: "식당", work: "갈바간판", types: ["galva"], image: workImage("03", "동두천 식당의 갈바간판") },
  { id: "6", regionKey: "uijeongbu", place: "의정부", business: "아이스크림", work: "BAR 타입 간판", types: ["etc"], image: workImage("04", "의정부 아이스크림 할인점의 BAR 타입 간판") },
  { id: "5", regionKey: "uijeongbu", place: "의정부 민락동", business: "헤어샵", work: "갈바간판", types: ["galva"], image: workImage("09", "의정부 민락동 헤어샵의 갈바간판") },
  { id: "4", regionKey: "seoul", place: "서울 가락동", business: "이자카야", work: "플렉스 간판", types: ["galva"], image: workImage("02", "서울 가락동 이자카야의 플렉스 간판") },
  { id: "3", regionKey: "gyeonggi", place: "화성 동탄", business: "동물병원", work: "갈바간판", types: ["galva"], image: workImage("07", "화성 동탄 동물병원의 갈바간판") },
  { id: "2", regionKey: "incheon", place: "인천", business: "과일가게", work: "갈바간판", types: ["galva"], image: workImage("06", "인천 과일가게의 갈바간판") },
  { id: "1", regionKey: "gyeonggi", place: "하남", business: "세차장", work: "경관조명", types: ["etc"], image: workImage("12", "하남 세차장 입구의 경관조명") },
];

/* ---------- 메인 · 최근 시공사례 ---------- */
export const worksSection = {
  label: "시공사례",
  title: "동네마다 직접 달고 온 간판이에요.",
  description: "여기 있는 사진은 모두 실제 시공 현장이에요.",
  tabsLabel: "지역별 시공사례",
  allTab: "전체",
  limit: 6,
  more: { label: "전체 사례 보기", href: "/works" },
  regionMore: (region: string) => `${region} 간판 사례 전체 보기`,
  empty: {
    text: (region: string) => `${region} 사례는 지금 정리하고 있어요. 다른 지역 사례를 먼저 둘러보세요.`,
    cta: { label: "전체 사례 보기", href: "/works" },
  },
};

/* ---------- 메인 · 색상 샘플링 (배경 이미지 섹션) ---------- */
export const colorCheck = {
  // 근거: 설문 11번 "계약한 고객이 좋아한 점 — 색상 샘플링까지 확인하는 디테일"
  label: "계약하신 사장님들이 가장 좋아하신 부분",
  title: ["화면 색과 간판 색은", "달라요."],
  description: "그래서 시공 전에 실제 색상 견본을 가게 앞에 직접 대보고 확인해요.",
  steps: [
    { no: "01", text: "가게 로고와 인테리어 색을 먼저 확인해요." },
    { no: "02", text: "실제 시트 색상 견본을 대보고 가장 가까운 색을 골라요." },
    { no: "03", text: "샘플링한 색으로 협의해서 제작해요." },
  ],
  image: {
    desktop: { src: "/images/home/color-bg.webp", width: 2400, height: 1350 },
    mobile: { src: "/images/home/color-bg-mobile.webp", width: 1080, height: 810 },
    alt: "간판 앞에서 시트 색상 견본 칩을 대보며 색을 맞추는 손",
  },
};

/* ---------- 메인 · 진행과정 요약 ---------- */
export type ProcessIconKey = "consult" | "measure" | "design" | "make" | "install";
export const processSummary = {
  label: "진행과정",
  title: "사진 보내고 나면 이렇게 진행돼요.",
  more: { label: "진행과정 자세히 보기", href: "/process" },
  // 문구는 사장님 확정본 (2026-12-13)
  steps: [
    { no: "01", icon: "consult", title: "상담 · 견적", text: "전화나 사진으로 간편하게 상담하고 예상 견적을 받아보세요." },
    { no: "02", icon: "measure", title: "현장 실측", text: "계약 진행 후 직접 방문해 정확한 크기와 설치 환경을 확인합니다." },
    { no: "03", icon: "design", title: "디자인 시안", text: "업종과 거리 환경을 고려한 시안을 만들고 원하실 때까지 수정합니다." },
    { no: "04", icon: "make", title: "제작", text: "확정된 시안으로 꼼꼼하게 제작하고 진행 상황을 공유합니다." },
    { no: "05", icon: "install", title: "시공 · A/S", text: "안전하게 설치하고, 시공 후에도 문제가 생기면 바로 달려갑니다." },
  ] as { no: string; icon: ProcessIconKey; title: string; text: string }[],
};

/* ---------- 지역 페이지 상단 소개 (지역 페이지 만들 때 사용) ---------- */
export const regionIntros: Record<RegionKey, string> = {
  // 사장님 확인 답변(FAQ)에 있는 사실만 사용. 지역마다 다른 장점을 앞세운다
  yangju: "양주 고원2나길 사무실로 직접 오셔서 상담받을 수 있어요. 오시기 전에 전화나 카톡으로 시간만 맞춰주세요.",
  dongducheon: "양주 사무실과 맞닿은 동네예요. 오픈 날짜가 급해도 일정부터 바로 확인해 드리고, 현수막은 디자인 확정 후 당일 출고도 가능해요.",
  namyangju: "가게 정면 사진만 보내주시면 무료로 예상 견적을 드려요. 디자인 확정 후 보통 3~5일이면 제작부터 시공까지 끝나요.",
  guri: "지금 간판 틀이 괜찮다면 천갈이로 비용을 아낄 수 있어요. 새 간판보다 훨씬 저렴하고, 상호 변경이 하루 만에 끝나요.",
  uijeongbu: "양주와 바로 붙어 있어, 시공 후 문제가 생겨도 바로 달려가요. LED·전원 쪽은 1년간 무상 점검해 드려요.",
};

/* ---------- 메인 · 마지막 CTA ---------- */
export const finalCta = {
  title: ["오픈 날짜가 정해졌다면,", "간판은 오늘 시작하세요."],
  description: "몇 칸만 적으면 카톡 상담창으로 바로 이어져요. 보내주신 날 회신해 드려요.",
  // 근거: 설문 11번 "계약한 고객이 좋아한 점"
  proofLabel: "계약하신 사장님들이 좋아하신 점",
  proof: ["착한 견적", "꼼꼼한 시공", "색상까지 확인하는 디테일"],
};

/* ---------- 푸터 ---------- */
export const footer = {
  infoTitle: "사업자 정보",
  info: [
    { label: "상호", value: business.companyName },
    { label: "대표", value: business.ceo },
    { label: "사업자등록번호", value: business.registrationNo },
    { label: "이메일", value: contact.email, href: `mailto:${contact.email}` },
    { label: "주소", value: business.address },
  ],
  areasTitle: "시공 지역",
  // 지역 페이지가 없는 넓은 지역 (링크 없이 표기)
  areasExtra: "서울 · 경기 · 인천 · 전국 출장 상담",
  privacy: { label: "개인정보처리방침", href: "/privacy" },
  copyright: `© ${business.companyName}`,
};

/* ---------- 견적 문의 양식 (메인 마지막 CTA · 문의하기 페이지 공용) ---------- */
export const quoteForm = {
  // 문의함 저장 (Cloudflare Pages Functions → D1). 실패해도 복사·카톡은 그대로 진행
  endpoint: "/api/inquiry",
  draftKey: "orangead-quote-draft",
  fields: {
    business: { label: "상호 또는 업종", placeholder: "예: 카페 오렌지 / 돈카츠 매장", required: true },
    region: {
      label: "지역",
      required: true,
      options: [...regions.map((r) => r.name), "그 외"],
      otherPlaceholder: "지역을 적어주세요 (예: 포천)",
    },
    types: {
      label: "필요한 시공",
      hint: "여러 개 고를 수 있어요.",
      required: true,
      options: [...services.map((s) => ({ key: s.key as string, name: s.name })), { key: "unknown", name: "잘 모르겠어요" }],
    },
    place: {
      label: "설치 위치",
      options: ["1층 외벽", "2층 이상 외벽", "건물 앞 (세우는 간판)", "실내", "잘 모르겠어요"],
    },
    existing: { label: "지금 간판", options: ["없음 (새로 달아요)", "있음 (교체)", "있음 (천갈이 상담)", "잘 모르겠어요"] },
    openDate: { label: "오픈 예정일", undecided: "아직 정하지 않았어요" },
    size: { label: "대략 크기", placeholder: "예: 가로 약 5m, 높이 60cm" },
    note: { label: "요청사항", placeholder: "원하는 색, 참고하고 싶은 간판 등을 편하게 적어주세요." },
    name: { label: "이름", placeholder: "홍길동", required: true },
    phone: { label: "연락처", placeholder: "010-0000-0000", required: true },
  },
  optional: "선택",
  consent: {
    label: "개인정보 수집·이용에 동의해요.",
    toggle: "내용 보기",
    detail: [
      "수집 항목: 이름, 연락처",
      "이용 목적: 견적 상담 회신",
      "보관 기간: 문의일로부터 6개월 뒤 파기",
      "보관 위치: Cloudflare 해외 서버 (국외 보관)",
      "동의하지 않으셔도 전화로 상담받으실 수 있어요.",
    ],
    privacyLink: { label: "개인정보처리방침", href: "/privacy" },
  },
  errors: {
    required: "꼭 적어주세요.",
    choose: "하나 이상 골라주세요.",
    phone: "연락처를 다시 확인해 주세요. (예: 010-0000-0000)",
    consent: "동의해 주셔야 보낼 수 있어요.",
  },
  submit: "견적 복사하고 카톡 보내기",
  phoneAlt: { label: "급하시면 전화", value: contact.phone, href: contact.tel },
  // 카톡으로 붙여넣을 글
  message: {
    title: "[오렌지애드 견적 문의]",
    photoLine: "가게 정면 사진은 이어서 보낼게요.",
    undecided: "미정",
  },
  preview: { title: "카톡으로 보낼 글 미리보기", empty: "양식을 채우면 여기에 정리돼요." },
  done: {
    title: "견적 내용이 복사됐어요.",
    description: "이제 카톡 상담창에 붙여넣고 가게 사진만 함께 보내주세요.",
    steps: [
      "아래 버튼으로 카톡 상담창을 열어요.",
      "'1:1 채팅하기'를 눌러요.",
      "채팅창을 길게 눌러 붙여넣고, 가게 정면 사진을 함께 보내요.",
    ],
    open: { label: "카톡 상담창 열기", href: contact.kakao },
    copyAgain: "다시 복사하기",
    copied: "복사했어요",
    copyFailed: "자동 복사가 안 됐어요. 아래 글을 길게 눌러 직접 복사해 주세요.",
    edit: "내용 고치기",
    reply: contact.reply,
  },
};

/* ---------- 문의하기 페이지 ---------- */
export const contactPage = {
  title: "사진 보내기 전에, 30초만 적어주세요.",
  description: "적어주신 내용이 정리돼서 복사되고, 카톡 상담창으로 바로 이어져요.",
  meta: {
    title: "견적 문의 | 오렌지애드컴퍼니",
    description: `간판·현수막·인쇄물 무료 견적 문의. 가게 사진을 카톡으로 보내주시면 당일 회신해 드려요. 전화 ${contact.phone}.`,
  },
};

/* ---------- 개인정보처리방침 /privacy ---------- */
export type PolicyBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export const privacyPage = {
  title: "개인정보처리방침",
  description: `${business.companyName}는 견적 문의에 답하는 데 필요한 정보만 받고, 6개월이 지나면 지웁니다.`,
  meta: {
    title: "개인정보처리방침 | 오렌지애드컴퍼니",
    description: "오렌지애드컴퍼니 견적 문의 양식의 개인정보 수집 항목, 보관 기간, 국외 보관, 삭제 요청 방법을 안내합니다.",
  },
  effectiveLabel: "시행일",
  effectiveDate: "2026년 12월 13일",
  tocLabel: "목차",
  sections: [
    {
      id: "purpose",
      title: "개인정보를 받는 목적",
      blocks: [
        { type: "p", text: "견적 문의에 회신하고 상담을 이어가기 위해서만 씁니다." },
        { type: "p", text: "광고 문자나 홍보 연락에는 쓰지 않습니다." },
      ],
    },
    {
      id: "items",
      title: "받는 항목",
      blocks: [
        {
          type: "table",
          head: ["구분", "항목", "받는 곳"],
          rows: [
            ["필수", "이름, 연락처", "견적 문의 양식"],
            ["선택", "상호 또는 업종, 지역, 필요한 시공, 설치 위치, 지금 간판, 오픈 예정일, 대략 크기, 요청사항", "견적 문의 양식"],
          ],
        },
        { type: "p", text: "요청사항 칸에는 주민등록번호나 계좌번호 같은 민감한 정보를 적지 말아 주세요." },
        {
          type: "p",
          text: "양식에 적던 내용은 손님 기기(브라우저) 안에만 임시로 남습니다. 버튼을 누르기 전에는 저희에게 전송되지 않습니다.",
        },
        {
          type: "p",
          text: "사이트 접속 과정에서 보안을 위해 접속 기록(IP 주소 등)이 호스팅 업체에서 처리될 수 있습니다. 저희가 따로 모으거나 저장하지는 않습니다.",
        },
      ],
    },
    {
      id: "period",
      title: "보관 기간과 삭제",
      blocks: [
        {
          type: "list",
          items: [
            "문의일로부터 6개월이 지나면 자동으로 지웁니다.",
            "같은 연락처로 30분 안에 다시 보내시면 새로 저장하지 않고, 앞의 문의를 고친 내용으로 덮어씁니다.",
            "삭제를 요청하시면 6개월 전이라도 바로 지웁니다.",
            "지운 정보는 다시 살릴 수 없는 방식으로 데이터베이스에서 삭제합니다.",
          ],
        },
        {
          type: "p",
          text: "계약으로 이어진 경우, 세금계산서 등 관련 법령이 정한 기록은 그 법령이 정한 기간 동안 따로 보관합니다.",
        },
      ],
    },
    {
      id: "third-party",
      title: "다른 곳에 제공하지 않습니다",
      blocks: [{ type: "p", text: "받은 개인정보를 다른 회사나 사람에게 제공하지 않습니다. 법령에 따라 요구받는 경우만 예외입니다." }],
    },
    {
      id: "outsourcing",
      title: "맡겨서 처리하는 일 (처리위탁)",
      blocks: [
        { type: "p", text: "사이트 운영과 문의 내용 보관을 아래 업체에 맡기고 있습니다." },
        {
          type: "table",
          head: ["맡긴 업체", "맡긴 일"],
          rows: [
            ["Cloudflare, Inc.", "사이트 호스팅, 문의 내용 보관(데이터베이스)"],
          ],
        },
      ],
    },
    {
      id: "overseas",
      title: "국외 보관 안내",
      blocks: [
        {
          type: "p",
          text: "Cloudflare의 서버가 해외에 있어, 문의 내용이 국외에 보관되거나 국외를 거쳐 전송됩니다. 견적 상담(계약 체결 전 단계)을 위해 필요한 보관·처리위탁입니다.",
        },
        {
          type: "table",
          head: ["받는 곳", "국가", "옮기는 항목", "시기와 방법", "보관 기간"],
          rows: [
            [
              "Cloudflare, Inc.\n개인정보 문의: privacyquestions@cloudflare.com\n전화: +82 70 4515 6893",
              "아시아·태평양 지역 (Cloudflare 데이터베이스 APAC 지역. 구체적인 국가는 Cloudflare가 정함)",
              "양식에 적은 모든 항목",
              "양식 버튼을 누를 때 암호화된 통신(HTTPS)으로 전송",
              "문의일로부터 6개월",
            ],
          ],
        },
        {
          type: "p",
          text: "국외 보관을 원하지 않으시면 양식 대신 전화로 상담받으실 수 있습니다. 이 경우 문의 내용은 저장되지 않습니다.",
        },
      ],
    },
    {
      id: "rights",
      title: "열람·정정·삭제 요청",
      blocks: [
        {
          type: "p",
          text: "내 문의 내용을 확인하거나 고치거나 지워달라고 언제든 요청하실 수 있습니다. 아래 전화나 이메일로 말씀해 주시면 확인 후 바로 처리합니다.",
        },
      ],
    },
    {
      id: "security",
      title: "안전하게 지키는 방법",
      blocks: [
        {
          type: "list",
          items: [
            "사이트와 주고받는 모든 내용은 암호화된 통신(HTTPS)으로 전송합니다.",
            "문의함은 이메일 인증을 거친 관리자만 열 수 있습니다.",
            "필요한 항목만 받고, 보관 기간이 지나면 자동으로 지웁니다.",
          ],
        },
      ],
    },
    {
      id: "officer",
      title: "개인정보 보호책임자",
      blocks: [
        {
          type: "table",
          head: ["구분", "내용"],
          rows: [
            ["책임자", `${business.ceo} (대표)`],
            ["전화", contact.phone],
            ["이메일", contact.email],
          ],
        },
      ],
    },
    {
      id: "remedy",
      title: "도움을 받을 수 있는 기관",
      blocks: [
        { type: "p", text: "개인정보 침해에 대한 상담이나 신고가 필요하시면 아래 기관에 문의하실 수 있습니다." },
        {
          type: "table",
          head: ["기관", "전화", "홈페이지"],
          rows: [
            ["개인정보분쟁조정위원회", "1833-6972", "www.kopico.go.kr"],
            ["개인정보침해신고센터 (한국인터넷진흥원)", "118", "privacy.kisa.or.kr"],
            ["대검찰청", "1301", "www.spo.go.kr"],
            ["경찰청", "182", "ecrm.police.go.kr"],
          ],
        },
      ],
    },
    {
      id: "changes",
      title: "방침이 바뀔 때",
      blocks: [{ type: "p", text: "내용이 바뀌면 시행 7일 전부터 이 페이지에 알립니다." }],
    },
  ] satisfies { id: string; title: string; blocks: PolicyBlock[] }[],
};

/* ---------- 자주 묻는 질문 (FAQ 페이지 + 서비스 상세 공용) ---------- */
export type FaqCategory = "estimate" | "schedule" | "existing" | "kind" | "print" | "area";
export const faqCategories: { key: FaqCategory; name: string }[] = [
  { key: "estimate", name: "견적·비용" },
  { key: "schedule", name: "기간·일정" },
  { key: "existing", name: "기존 간판" },
  { key: "kind", name: "간판 종류" },
  { key: "print", name: "인쇄물" },
  { key: "area", name: "지역·출장" },
];
export type Faq = { id: string; category: FaqCategory; q: string; a: string };
export const faqs: Faq[] = [
  { id: "estimate-how", category: "estimate", q: "간판 견적은 어떻게 받나요?", a: "가게 정면 사진과 원하는 위치를 카톡으로 보내주시면, 그날 예상 견적을 안내해 드려요." },
  { id: "estimate-fee", category: "estimate", q: "간판 견적 받는 데 비용이 드나요?", a: "견적은 무료예요. 사진만 보내주시면 예상 견적부터 안내해 드려요." },
  { id: "estimate-price", category: "estimate", q: "간판 가격은 대략 얼마인가요?", a: "크기·종류·설치 높이에 따라 달라져서, 사진을 보고 정확하게 알려드려요." },
  { id: "estimate-measure", category: "estimate", q: "현장 실측도 와주시나요?", a: "네, 계약 진행 후 방문해서 실측해요. 그 전에는 현장 사진으로 견적을 드리는데, 실측 후에도 크게 차이 나지 않아요." },
  { id: "estimate-reply", category: "estimate", q: "문의하면 답장은 언제 오나요?", a: "보내주신 날 회신해 드려요. 현장 작업 중이면 그날 저녁에 연락드려요." },
  { id: "schedule-period", category: "schedule", q: "간판 제작 기간은 얼마나 걸리나요?", a: "보통 디자인 확정 후 3~5일이면 제작·시공까지 끝나요. 채널간판은 3~7일 정도 걸려요." },
  { id: "schedule-rush", category: "schedule", q: "오픈 날짜가 얼마 안 남았는데 가능할까요?", a: "일정 알려주시면 맞춰드릴 수 있는지 바로 확인해 드려요. 현수막·천갈이는 빠르게 가능해요." },
  { id: "schedule-banner", category: "schedule", q: "현수막은 주문하면 언제 받을 수 있나요?", a: "디자인 확정 후 당일 출고, 늦어도 1~2일이면 받으실 수 있어요. 설치까지 원하시면 날짜 맞춰 방문해 드려요." },
  { id: "existing-reuse", category: "existing", q: "기존 간판을 재사용할 수 있나요?", a: "틀 상태가 괜찮으면 재사용해서 비용을 아낄 수 있어요. 사진 보내주시면 가능 여부를 바로 알려드려요." },
  { id: "existing-refacing", category: "existing", q: "간판 천갈이는 뭔가요?", a: "간판 틀은 그대로 두고 앞면의 천이나 시트만 새로 바꾸는 방법이에요. 새 간판보다 훨씬 저렴하고, 하루 만에 상호 변경이 끝나요." },
  { id: "existing-removal", category: "existing", q: "기존 간판 철거도 해주시나요?", a: "네, 기존 간판 철거부터 새 간판 설치까지 한 번에 해드려요." },
  { id: "kind-channel-galva", category: "kind", q: "채널간판과 갈바간판은 뭐가 다른가요?", a: "채널간판은 글자 하나하나를 입체로 만들어 밤에 빛나는 간판이고, 갈바간판은 판 위에 글자를 올린 깔끔한 간판이에요. 업종과 예산에 맞게 추천해 드려요." },
  { id: "kind-awning-color", category: "kind", q: "어닝 색을 간판 색과 맞출 수 있나요?", a: "시공 전에 실제 색상 견본을 대보고 확인해요." },
  { id: "kind-draft", category: "kind", q: "디자인 시안도 만들어 주시나요?", a: "네, 시안을 만들어 드리고 마음에 드실 때까지 수정해 드려요." },
  { id: "kind-permit", category: "kind", q: "간판 설치하려면 허가가 필요한가요?", a: "간판 크기와 위치에 따라 신고가 필요할 수 있어요. 필요한 서류와 절차는 상담 때 안내해 드려요." },
  { id: "kind-as", category: "kind", q: "간판 A/S도 해주시나요?", a: "네, 시공 후 문제가 생기면 바로 달려갑니다. LED·전원 쪽은 1년간 무상 점검해 드려요." },
  { id: "print-only", category: "print", q: "전단지나 명함만 따로 주문해도 되나요?", a: "네, 명함·전단지·스티커만 따로도 주문하실 수 있어요." },
  { id: "print-match", category: "print", q: "간판이랑 명함 디자인을 같이 맞출 수 있나요?", a: "간판과 같은 색과 로고로 명함·전단지·스티커까지 맞춰 드려요." },
  { id: "area-range", category: "area", q: "어느 지역까지 시공하시나요?", a: "양주·동두천·남양주·구리·의정부를 중심으로, 서울·경기·인천과 전국 어디든 상담 후 출장 가능해요." },
  { id: "area-visit", category: "area", q: "양주 사무실로 직접 방문해도 되나요?", a: "네, 방문 상담 가능해요. 오시기 전에 전화나 카톡으로 시간만 맞춰주세요." },
];

/* ---------- 서비스 상세 /services/[종류] ---------- */
export type DiagramPart = { label: string };
export type ServiceDetail = {
  fits: string[];
  diagram: { title: string; caption: string; parts: DiagramPart[] };
  faqIds: string[];
  image: { src: string; alt: string; width: number; height: number };
};

const svcImage = (key: ServiceKey, alt: string) => ({ src: `/images/services/${key}.webp`, alt, width: 1600, height: 1600 });
const diagramCaption = "일반적인 구조예요. 실제 자재와 크기는 현장과 디자인에 맞춰 정해요.";

export const serviceDetails = {
  channel: {
    fits: ["밤에도 상호가 멀리서 보여야 할 때", "새로 오픈해서 가게 얼굴을 처음 만들 때", "글자 모양을 로고 그대로 살리고 싶을 때"],
    diagram: { title: "글자 한 개의 단면", caption: diagramCaption, parts: [{ label: "앞면 (빛이 나오는 면)" }, { label: "옆판" }, { label: "LED 조명" }, { label: "뒤판 · 벽 고정" }, { label: "전원 장치" }] },
    faqIds: ["estimate-how", "kind-channel-galva", "schedule-period", "kind-permit"],
    image: svcImage("channel", "저녁 무렵 불이 켜진 입체 글자 간판을 가까이서 본 모습"),
  },
  refacing: {
    fits: ["가게를 인수해서 상호만 바꾸면 될 때", "간판 틀은 멀쩡한데 앞면 색이 바랬을 때", "비용과 공사 시간을 줄이고 싶을 때"],
    diagram: { title: "바꾸는 부분과 그대로 두는 부분", caption: diagramCaption, parts: [{ label: "기존 간판 틀 (그대로)" }, { label: "새 앞면 (천 · 시트)" }, { label: "안쪽 조명 (상태 확인)" }] },
    faqIds: ["existing-refacing", "existing-reuse", "estimate-price"],
    image: svcImage("refacing", "기존 간판 틀에 새 앞면을 씌우는 작업 장면"),
  },
  galva: {
    fits: ["건물 외벽이 넓어서 크게 보여야 할 때", "상호와 전화번호를 함께 보여줄 때", "여러 층 건물에서 층별 간판이 필요할 때"],
    diagram: { title: "정면 구성", caption: diagramCaption, parts: [{ label: "바탕 판" }, { label: "글자 (입체 또는 시트)" }, { label: "테두리 마감" }, { label: "벽 고정 틀" }] },
    faqIds: ["kind-channel-galva", "kind-permit", "kind-as"],
    image: svcImage("galva", "건물 외벽에 넓게 설치된 판 간판의 일부를 가까이서 본 모습"),
  },
  banner: {
    fits: ["개업 날짜를 알릴 때", "할인 · 행사를 짧게 알릴 때", "간판이 나오기 전 임시로 상호를 걸 때"],
    diagram: { title: "현수막 구성", caption: diagramCaption, parts: [{ label: "출력 면" }, { label: "끈 구멍" }, { label: "끈 · 고정대" }] },
    faqIds: ["schedule-banner", "schedule-rush", "estimate-price"],
    image: svcImage("banner", "가게 앞에 걸린 현수막을 비스듬히 올려다본 모습"),
  },
  sheet: {
    fits: ["영업시간 · 메뉴를 유리창에 안내할 때", "유리창이나 벽을 꾸미고 싶을 때", "문에 상호와 로고를 붙일 때"],
    diagram: { title: "유리창 정면", caption: diagramCaption, parts: [{ label: "유리" }, { label: "글자 시트 (오려 붙임)" }, { label: "실사 출력 그림" }] },
    faqIds: ["kind-draft", "estimate-price", "schedule-period"],
    image: svcImage("sheet", "가게 유리창에 시트 글자를 붙이는 손을 가까이서 본 모습"),
  },
  pole: {
    fits: ["매장이 건물 안쪽에 있어 길에서 안 보일 때", "주차장 입구를 안내해야 할 때", "도로에서 멀리서도 보여야 할 때"],
    diagram: { title: "측면 구성", caption: diagramCaption, parts: [{ label: "간판 몸체 (양면)" }, { label: "기둥" }, { label: "바닥 고정 (기초)" }, { label: "조명" }] },
    faqIds: ["kind-permit", "estimate-measure", "kind-as"],
    image: svcImage("pole", "건물 앞 바닥에 세워진 지주간판을 아래에서 올려다본 모습"),
  },
  acrylic: {
    fits: ["카운터 뒤 벽에 로고를 달 때", "사진 찍기 좋은 실내 벽을 만들 때", "사무실 · 병원 안내 글자가 필요할 때"],
    diagram: { title: "벽에서 띄워 다는 구조", caption: diagramCaption, parts: [{ label: "입체 글자" }, { label: "띄움 고정 핀" }, { label: "벽면" }] },
    faqIds: ["kind-draft", "schedule-period", "estimate-price"],
    image: svcImage("acrylic", "실내 벽에 띄워 단 입체 글자에 그림자가 진 모습"),
  },
  awning: {
    fits: ["카페 · 베이커리 입구를 또렷하게 할 때", "쇼윈도에 햇빛이 많이 들 때", "가게 앞에 비를 피할 자리를 만들 때"],
    diagram: { title: "측면 구성", caption: diagramCaption, parts: [{ label: "천막 원단" }, { label: "프레임 (팔)" }, { label: "벽 고정 부분" }, { label: "앞 늘어뜨림 (상호 인쇄)" }] },
    faqIds: ["kind-awning-color", "kind-permit", "kind-as"],
    image: svcImage("awning", "가게 입구 위 어닝 천막을 아래에서 올려다본 모습"),
  },
  print: {
    fits: ["오픈 전단지를 돌릴 때", "간판과 같은 로고로 명함을 만들 때", "포장용 스티커 · 냉장고 종이자석이 필요할 때"],
    diagram: { title: "간판과 맞추는 인쇄물", caption: "간판과 같은 색과 로고로 맞춰요. 종류: 전단지 · 명함 · 리플렛 · 스티커 · 종이자석.", parts: [{ label: "명함" }, { label: "전단지 · 리플렛" }, { label: "스티커" }, { label: "종이자석" }] },
    faqIds: ["print-only", "print-match", "kind-draft"],
    image: svcImage("print", "책상 위에 같은 색으로 맞춘 명함과 전단지, 스티커를 겹쳐 놓은 모습"),
  },
} satisfies Record<ServiceKey, ServiceDetail>;

export const servicePage = {
  breadcrumbRoot: { label: "서비스", href: "/services" },
  typeLabel: (no: string) => `TYPE ${no}`,
  cta: "카톡으로 견적 확인하기",
  fitsTitle: "이럴 때 맞아요",
  diagramLabel: "구조",
  worksTitle: (name: string) => `${name} 시공사례`,
  worksMore: { label: "시공사례 전체 보기", href: "/works" },
  worksFill: { label: "다른 시공사례 보기", text: "사례는 작업이 끝날 때마다 올려요. 비슷한 가게의 다른 간판도 둘러보세요.", href: "/works" },
  faqTitle: "자주 묻는 질문",
  faqMore: { label: "질문 전체 보기", href: "/faq" },
  band: {
    title: (name: string) => `${name}, 가게 사진 한 장으로 시작해요.`,
    text: "양식에 종류가 미리 골라져 있어요. 나머지 몇 칸만 채우면 카톡으로 이어져요.",
  },
  meta: {
    title: (name: string) => `양주 ${name} 제작·시공 | 오렌지애드컴퍼니`,
    description: (name: string, summary: string) =>
      `${summary} 양주·의정부와 수도권 ${name} 제작·시공. 사진을 보내주시면 당일 견적을 드려요.`,
  },
  other: "다른 서비스",
};

export const servicesIndex = {
  title: "가게에 필요한 간판과 인쇄물.",
  description: "종류를 몰라도 괜찮아요. 가게 사진을 보내주시면 맞는 걸 골라 알려드려요.",
  signGroup: "간판",
  printGroup: "인쇄물",
  printItems: "전단지 · 명함 · 리플렛 · 스티커 · 종이자석",
  detail: "자세히 보기",
  meta: {
    title: "간판 · 현수막 · 인쇄물 서비스 | 오렌지애드컴퍼니",
    description: "채널간판, 천갈이, 갈바·플렉스, 현수막, 시트, 지주간판, 아크릴, 어닝, 인쇄물까지. 양주·의정부·서울·경기·인천 간판 제작·시공.",
  },
  band: {
    title: "어떤 간판이 맞을지 모르겠다면,",
    text: "가게 사진을 보내주시면 위치와 예산에 맞는 종류를 골라 알려드려요.",
    cta: { label: "사진 보내고 추천받기", href: "/contact" },
  },
};

/* ---------- 진행과정 /process ---------- */
export const processPage = {
  title: "사진 한 장에서 시공까지, 5단계예요.",
  description: "단계마다 사장님이 하실 일은 짧게, 나머지는 저희가 챙겨요.",
  meta: {
    title: "간판 제작 진행과정과 기간 | 오렌지애드컴퍼니",
    description: "상담·견적부터 현장 실측, 디자인 시안, 제작, 시공·A/S까지 5단계. 보통 디자인 확정 후 3~5일이면 제작·시공까지 끝나요.",
  },
  ownerLabel: "사장님",
  usLabel: "저희",
  timeLabel: "걸리는 시간",
  // 설명(text)은 메인 요약과 같은 사장님 확정본. 할 일은 확정본을 나눠 쓴 것
  steps: [
    { owner: "가게 정면 사진을 카톡으로 보내주세요.", us: "사진을 보고 예상 견적을 알려드려요.", time: "사진 받으면 바로" },
    { owner: "방문 가능한 날짜만 알려주세요.", us: "계약 후 직접 가서 크기와 설치 환경을 확인해요.", time: "계약 진행 후" },
    { owner: "시안을 보고 고칠 점을 말씀해 주세요.", us: "원하실 때까지 시안을 고쳐요.", time: "1~2일" },
    { owner: "확정된 시안만 확인해 주세요.", us: "제작하면서 진행 상황을 알려드려요.", time: "3~5일" },
    { owner: "설치 날 가게 앞 자리만 비워 주세요.", us: "안전하게 설치하고, 문제가 생기면 바로 가요.", time: "하루" },
  ],
  draftImage: {
    src: "/images/process/design-draft.webp",
    alt: "책상 위에 출력한 간판 시안과 색상 견본을 펼쳐 놓은 모습",
    width: 1600,
    height: 1200,
  },
  prep: {
    title: "이렇게 보내주시면 더 정확해요.",
    text: "세 가지만 있으면 견적이 훨씬 빨라져요.",
    items: ["가게 정면 전체가 나온 사진", "간판을 달고 싶은 위치와 대략 크기", "참고하고 싶은 디자인 (선택)"],
    cta: { label: "카톡으로 사진 보내고 견적 확인하기", href: "/contact" },
  },
};

/* ---------- 자주 묻는 질문 /faq ---------- */
export const faqPage = {
  title: "자주 묻는 질문",
  description: "카톡으로 많이 물어보시는 질문을 모았어요. 찾는 답이 없으면 편하게 물어보세요.",
  meta: {
    title: "간판 견적·가격·제작 기간 자주 묻는 질문 | 오렌지애드컴퍼니",
    description: "간판 견적 비용, 제작 기간, 기존 간판 재사용, 시공 지역까지. 양주·의정부·서울·경기·인천 간판 제작에 자주 묻는 질문이에요.",
  },
  navLabel: "분류 바로가기",
  band: {
    title: "찾는 답이 없으셨나요?",
    text: "가게 사진과 함께 물어보시면 보내주신 날 답해 드려요.",
    cta: { label: "카톡으로 물어보기", href: "/contact" },
  },
};

/* ---------- 시공사례 페이지 (/works, /works/[지역], /works/type/[종류], /works/[글번호]) ----------
 * 지금은 seedWorks(기존 실사 12장)로 그린다. 게시판 연결 후에는 같은 틀에 D1 글이 채워진다.
 */
export const workTitle = (w: Work) => `${w.business} ${w.work}`;
export const workHref = (w: Work) => `/works/${w.id}`;
export const workTypeName = (k: WorkTypeKey) => workTypes.find((t) => t.key === k)?.name ?? k;
export const regionName = (k: AreaKey | null) => (k ? (areas.find((r) => r.key === k)?.name ?? k) : "기타");

export const worksPage = {
  title: "시공사례",
  description: "여기 있는 사진은 모두 실제 시공 현장이에요. 지역과 종류로 골라 보세요.",
  meta: {
    title: "간판 시공사례 | 양주·의정부·서울·인천 현장 사진 | 오렌지애드컴퍼니",
    description: "양주·의정부·동두천과 서울·경기·인천 간판 시공사례. 채널간판, 갈바, 어닝, 현수막 등 실제 현장 사진을 지역·종류별로 볼 수 있어요.",
  },
  all: "전체",
  other: "기타",
  regionLabel: "지역",
  typeLabel: "종류",
  count: (n: number) => `${n}건`,
  perPage: 12,
  pageLabel: (n: number) => `${n}쪽`,
  prev: "이전",
  next: "다음",
  noResult: "이 조건의 사례는 아직 없어요. 다른 조건으로 골라 보세요.",
  reset: "조건 지우기",
  band: {
    title: "우리 가게 간판도 이렇게 바꿔볼까요?",
    text: "가게 정면 사진만 보내주시면 보내주신 날 회신해 드려요.",
    cta: { label: "카톡으로 사진 보내고 견적 확인하기", href: "/contact" },
  },
};

export const regionPage = {
  title: (name: string) => `${name} 간판 시공사례`,
  meta: {
    title: (name: string) => `${name} 간판 제작·시공 사례 | 오렌지애드컴퍼니`,
    description: (name: string, latest: string[]) =>
      latest.length
        ? fitList((list) => `${name} 간판 시공사례: ${list}. 오렌지애드컴퍼니가 직접 제작·시공한 현장 사진이에요.`, latest) ||
          `${name} 간판 시공사례. 오렌지애드컴퍼니가 직접 제작·시공한 현장 사진이에요.`
        : `${name} 간판 제작·시공 상담. 가게 사진 한 장으로 견적을 시작해요.`,
  },
  empty: {
    title: (name: string) => `${name} 사례는 지금 정리하고 있어요.`,
    text: "가까운 다른 지역 사례를 먼저 둘러보세요. 상담은 지금도 가능해요.",
  },
  otherRegions: "다른 지역 사례",
  popularTitle: (name: string) => `${name} 사례에 많은 종류`,
  faqTitle: "자주 묻는 질문",
  faqs: (name: string): Faq[] => [
    { id: "region-estimate", category: "area", q: `${name}에서도 사진으로 견적을 받을 수 있나요?`, a: "가게 정면 사진과 원하는 위치를 카톡으로 보내주시면, 그날 예상 견적을 안내해 드려요." },
    { id: "region-measure", category: "area", q: `${name} 간판 현장 실측도 와주시나요?`, a: "네, 계약 진행 후 방문해서 실측해요. 그 전에는 현장 사진으로 견적을 드려요." },
  ],
  band: {
    title: (name: string) => `${name}에서 간판을 준비하고 계신가요?`,
    text: "양식에 지역이 미리 골라져 있어요. 몇 칸만 채우면 카톡으로 이어져요.",
    cta: "카톡으로 사진 보내고 견적 확인하기",
  },
};

export const typePage = {
  title: (name: string) => `${name} 시공사례`,
  meta: {
    title: (name: string) => `${name} 시공사례 | 오렌지애드컴퍼니`,
    description: (name: string, latest: string[]) =>
      latest.length
        ? fitList((list) => `${name} 시공사례: ${list}. 양주·의정부·서울·경기·인천 등 실제 현장 사진이에요.`, latest) ||
          `${name} 시공사례. 양주·의정부·서울·경기·인천 등 실제 현장 사진이에요.`
        : `${name} 시공사례를 정리하고 있어요. 가게 사진 한 장으로 견적을 시작해요.`,
  },
  serviceLink: (name: string) => `${name} 자세히 보기`,
  others: "다른 종류 사례",
  etcText: "9가지 종류에 들어가지 않는 작업을 모았어요. 경관조명, 금속 간판처럼 현장에 맞춰 만든 것들이에요.",
  empty: (name: string) => `${name} 사례는 지금 정리하고 있어요. 다른 종류 사례를 먼저 둘러보세요.`,
  band: { title: (name: string) => `${name}, 가게 사진 한 장으로 시작해요.`, text: "양식에 종류가 미리 골라져 있어요.", cta: "카톡으로 사진 보내고 견적 확인하기" },
};

export const workDetail = {
  rootLabel: "시공사례",
  rows: { region: "지역", type: "종류", business: "업종", work: "작업", date: "시공일" },
  photoAlt: (w: { place: string; business: string; work: string }) => `${w.place} ${w.business} 매장의 ${w.work}`,
  sameRegion: (name: string) => `${name}의 다른 사례`,
  sameType: (name: string) => `다른 ${name} 사례`,
  back: "시공사례 전체 보기",
  meta: {
    // 이름이 길어 40자·80자를 넘으면 뒤쪽 꼬리말부터 줄인다
    title: (w: Work) =>
      firstFit(META_LIMIT.title, [
        `${w.place} ${w.business} ${w.work} | 오렌지애드컴퍼니 시공사례`,
        `${w.place} ${w.business} ${w.work} | 오렌지애드컴퍼니`,
        `${w.place} ${w.business} ${w.work} | 오렌지애드`,
        `${w.business} ${w.work} | 오렌지애드`,
      ]),
    description: (w: Work) =>
      firstFit(META_LIMIT.description, [
        `${w.place} ${w.business} 매장의 ${w.work} 시공사례예요. 오렌지애드컴퍼니가 직접 제작·시공했어요.`,
        `${w.place} ${w.business} 매장의 ${w.work} 시공사례예요.`,
      ]),
  },
};

/* ---------- 관리자 (/admin · 검색 제외) ---------- */
export const adminPage = {
  meta: { title: "관리자 | 오렌지애드컴퍼니" },
  title: "관리자",
  tabs: { posts: "시공사례", inbox: "문의함" },
  newCount: (n: number) => `새 문의 ${n}건`,
  loadError: "불러오지 못했어요. 잠시 뒤 다시 열어 주세요.",
  retry: "다시 불러오기",
  posts: {
    add: "새 사례 올리기",
    empty: "아직 올린 사례가 없어요.",
    count: (n: number) => `전체 ${n}건`,
    pinned: "메인 고정",
    hidden: "숨김",
    edit: "고치기",
    remove: "지우기",
    confirmRemove: "이 사례를 지울까요? 사진도 함께 지워지고 되돌릴 수 없어요.",
    view: "사이트에서 보기",
  },
  editor: {
    newTitle: "새 사례 올리기",
    editTitle: "사례 고치기",
    photos: "사진",
    photosHint: "첫 번째 사진이 대표 사진이에요. 올리면 긴 변 2000px 이하 WebP로 자동으로 줄여요.",
    addPhotos: "사진 고르기",
    uploading: (done: number, total: number) => `사진 올리는 중 ${done}/${total}`,
    makeCover: "대표로",
    removePhoto: "빼기",
    region: "지역",
    otherRegion: "기타",
    place: "장소 표기",
    placeHint: "카드와 제목에 그대로 나와요. 예: 양주 옥정동",
    business: "업종",
    businessHint: "예: 케이크, 헤어샵",
    work: "작업",
    workHint: "예: 어닝 + 간판, LED 채널간판",
    types: "종류 (여러 개 고를 수 있어요)",
    date: "시공일 (선택)",
    body: "짧은 설명 (선택)",
    bodyHint: "현장 상황이나 고객 요청처럼 사진만으로 알 수 없는 내용을 적어 주세요.",
    pinned: "메인 시공사례에 고정",
    published: "사이트에 공개",
    preview: "카드 미리보기",
    save: "저장하기",
    saving: "저장 중",
    cancel: "닫기",
    saved: "저장했어요. 사이트에 바로 보여요.",
  },
  inbox: {
    filters: { all: "전체", new: "새 문의", contacted: "연락함", done: "완료" },
    empty: "문의가 없어요.",
    keep: "문의는 6개월 뒤 자동으로 지워져요.",
    call: "전화",
    remove: "지우기",
    confirmRemove: "이 문의를 지울까요? 되돌릴 수 없어요.",
    fields: { business: "업종·상호", region: "지역", types: "필요한 시공", place: "설치 위치", existing: "기존 간판", open_date: "오픈 예정", size: "크기", note: "요청 사항" },
    status: { new: "새 문의", contacted: "연락함", done: "완료" },
    showMessage: "보낸 내용 전체 보기",
  },
};

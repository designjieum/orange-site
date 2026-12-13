/**
 * /llms.txt — ChatGPT · Claude · Perplexity 같은 AI 검색·답변 서비스가 업체 정보를 정확히 인용하도록 만든 요약본.
 * 모든 값은 lib/content.ts 에서 가져온다 (빌드 때 정적 파일로 만들어짐).
 */
import {
  areas,
  business,
  contact,
  faqCategories,
  faqs,
  processSummary,
  processPage,
  regions,
  seedWorks,
  services,
  site,
  social,
  workTitle,
} from "@/lib/content";

export const dynamic = "force-static";

const u = (p: string) => `${site.url}${p}`;

function body() {
  const steps = processSummary.steps.map(
    (s, i) => `${i + 1}. ${s.title}: ${s.text} (걸리는 시간: ${processPage.steps[i]?.time ?? "-"})`,
  );
  const faqLines = faqCategories.flatMap((c) => {
    const items = faqs.filter((f) => f.category === c.key && !f.a.includes("[확인 필요"));
    return items.length ? [`### ${c.name}`, ...items.map((f) => `- Q. ${f.q}\n  A. ${f.a}`), ""] : [];
  });

  return [
    `# ${site.name} (${site.alternateNames.join(", ")})`,
    "",
    `> ${site.summary}`,
    "",
    "## 기본 정보",
    `- 상호: ${business.companyName}`,
    `- 업종: ${site.category} 제작 · 시공`,
    `- 대표: ${business.ceo}`,
    `- 사업자등록번호: ${business.registrationNo}`,
    `- 주소: ${business.address}`,
    `- 전화: ${contact.phone}`,
    `- 카카오톡 상담: ${contact.kakao}`,
    `- 이메일: ${contact.email}`,
    `- 상담 시간: ${contact.hours}`,
    `- 회신: ${contact.reply}`,
    `- 견적: 무료. 가게 정면 사진을 카카오톡으로 보내면 당일 예상 견적 안내`,
    `- 주요 시공 지역: ${regions.map((r) => r.name).join(", ")}`,
    `- 그 밖의 시공 지역: ${areas.filter((a) => !regions.some((r) => r.key === a.key)).map((a) => a.name).join(", ")}, 전국 (상담 후 출장)`,
    `- 웹사이트: ${site.url}`,
    ...social.map((s) => `- ${s.label}: ${s.href}`),
    "",
    "## 서비스",
    ...services.map((s) => `- [${s.name}](${u(`/services/${s.key}`)}): ${s.summary}`),
    "",
    "## 진행과정",
    ...steps,
    "",
    "## 자주 묻는 질문",
    "",
    ...faqLines,
    "## 시공사례",
    ...seedWorks.map((w) => `- [${w.place} ${workTitle(w)}](${u(`/works/${w.id}`)})`),
    `- 전체 목록: ${u("/works")}`,
    "",
    "## 주요 페이지",
    `- [홈](${u("/")})`,
    `- [서비스 전체](${u("/services")})`,
    `- [시공사례](${u("/works")})`,
    ...regions.map((r) => `- [${r.name} 간판 시공사례](${u(`/works/${r.key}`)})`),
    `- [진행과정](${u("/process")})`,
    `- [자주 묻는 질문](${u("/faq")})`,
    `- [견적 문의](${u("/contact")})`,
    "",
  ].join("\n");
}

export function GET() {
  return new Response(body(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

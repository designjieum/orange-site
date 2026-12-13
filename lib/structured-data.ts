/**
 * 검색엔진 · AI 검색용 구조화 데이터 (schema.org JSON-LD).
 * 값은 모두 lib/content.ts 에서 가져온다. 사실이 아닌 값(평점, 가격대 등)은 넣지 않는다.
 */
import { business, contact, faqs, services, site, social, type Faq } from "./content";

const abs = (p: string) => (p.startsWith("http") ? p : `${site.url}${p}`);
const tel = `+82-${contact.phone.replace(/^0/, "")}`;

export const ids = {
  business: `${site.url}/#business`,
  website: `${site.url}/#website`,
};

/** 넓은 지역은 시·도, 나머지는 시 */
const wide: Record<string, string> = { 서울: "서울특별시", 경기: "경기도", 인천: "인천광역시" };
const areaServed = business.areaServed.map((name) =>
  wide[name] ? { "@type": "AdministrativeArea", name: wide[name] } : { "@type": "City", name: `${name}시` },
);

/** 사이트 전체: 업체 정보(LocalBusiness) + 웹사이트 */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": ids.business,
        name: site.name,
        alternateName: site.alternateNames,
        description: site.summary,
        url: site.url,
        logo: abs(site.logo),
        image: abs(site.ogImage.src),
        telephone: tel,
        email: contact.email,
        founder: { "@type": "Person", name: business.ceo },
        taxID: business.registrationNo,
        address: {
          "@type": "PostalAddress",
          addressCountry: "KR",
          addressRegion: business.addressParts.region,
          addressLocality: business.addressParts.locality,
          streetAddress: business.addressParts.street,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: business.openingHours.opens,
            closes: business.openingHours.closes,
          },
        ],
        areaServed,
        contactPoint: [
          { "@type": "ContactPoint", contactType: "customer service", telephone: tel, availableLanguage: ["ko"] },
          { "@type": "ContactPoint", contactType: "sales", url: contact.kakao, availableLanguage: ["ko"] },
        ],
        sameAs: social.map((s) => s.href),
        knowsAbout: services.map((s) => s.name),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: site.category,
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.name, description: s.summary, url: abs(`/services/${s.key}`) },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": ids.website,
        url: site.url,
        name: site.name,
        alternateName: site.alternateNames,
        inLanguage: "ko-KR",
        publisher: { "@id": ids.business },
      },
    ],
  };
}

/** 현재 위치 (마지막 항목은 주소 없이 현재 페이지) */
export function breadcrumbLd(items: { label: string; href?: string }[]) {
  const list = [{ label: "홈", href: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: list.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.label,
      ...(it.href && { item: abs(it.href) }),
    })),
  };
}

/** 서비스 상세 */
export function serviceLd(s: { key: string; name: string; summary: string }, image?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: s.summary,
    url: abs(`/services/${s.key}`),
    ...(image && { image: abs(image) }),
    provider: { "@id": ids.business },
    areaServed,
  };
}

/** FAQ: 답이 확정된 질문만 */
export function faqLd(list: Faq[] = faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: list
      .filter((f) => !f.a.includes("[확인 필요"))
      .map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/** <script> 안에 안전하게 넣을 JSON */
export const ldJson = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

/** 진행과정 (단계별 순서) */
export function howToLd(name: string, description: string, steps: { title: string; text: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    inLanguage: "ko-KR",
    step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.text })),
  };
}

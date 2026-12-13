import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { faqCategories, faqPage as fp, faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: fp.meta.title,
  description: fp.meta.description,
  alternates: { canonical: "/faq" },
  openGraph: { title: fp.meta.title, description: fp.meta.description, url: "/faq" },
};

const hover = "duration-(--duration-hover) ease-(--ease-snap)";

// 검색엔진용 FAQ 구조화 데이터: 답이 확정된 질문만 넣는다
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs
    .filter((f) => !f.a.includes("[확인 필요"))
    .map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function FaqPage() {
  const groups = faqCategories.map((c) => ({ ...c, items: faqs.filter((f) => f.category === c.key) })).filter((g) => g.items.length);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section aria-labelledby="faq-page-title" className="pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="container-x">
          <header className="max-w-[44rem]">
            <h1
              id="faq-page-title"
              className="text-[clamp(1.9375rem,1.2rem+2.6vw,3.0625rem)] leading-[1.25] font-extrabold tracking-[-0.025em] text-balance break-keep text-ink"
            >
              {fp.title}
            </h1>
            <p className="mt-4 text-body text-pretty break-keep text-ink/75 md:text-lead">{fp.description}</p>
          </header>

          <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-12 lg:gap-8">
            {/* 분류 바로가기 */}
            <nav aria-label={fp.navLabel} className="lg:col-span-3">
              <div className="lg:sticky lg:top-[calc(var(--spacing-header)+32px)]">
                <p className="text-label font-bold tracking-[0.04em] text-teal-deep">{fp.navLabel}</p>
                <ul className="mt-3 grid grid-cols-2 gap-px border border-ink/15 bg-ink/15 sm:grid-cols-3 lg:grid-cols-1 lg:gap-0 lg:border-0 lg:border-t lg:bg-transparent">
                  {groups.map((g) => (
                    <li key={g.key} className="bg-paper lg:border-b lg:border-ink/15">
                      <a
                        href={`#${g.key}`}
                        className={`group flex min-h-12 items-center justify-between gap-3 px-4 text-[0.9375rem] font-medium text-ink transition-colors lg:px-0 ${hover} hover:text-teal-deep`}
                      >
                        <span className="whitespace-nowrap">{g.name}</span>
                        <span className="font-mono text-label text-ink/50 tabular-nums group-hover:text-teal-deep">
                          {String(g.items.length).padStart(2, "0")}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>

            {/* 분류별 질문 */}
            <div className="min-w-0 lg:col-span-9 lg:pl-8">
              {groups.map((g, i) => (
                <section
                  key={g.key}
                  id={g.key}
                  aria-labelledby={`${g.key}-title`}
                  className={`scroll-mt-[calc(var(--spacing-header)+24px)] ${i > 0 ? "mt-14 md:mt-20" : ""}`}
                >
                  <h2 id={`${g.key}-title`} className="mb-4 flex items-center gap-3 text-[1.5625rem] leading-none font-bold tracking-[-0.02em] text-ink">
                    <span className="translate-y-px font-mono text-[0.9375rem] font-medium tracking-normal text-teal-deep tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {g.name}
                  </h2>
                  <FaqAccordion items={g.items} />
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand title={fp.band.title} text={fp.band.text} cta={fp.band.cta} image={{ src: "/images/home/hero-bg.webp" }} />
    </>
  );
}

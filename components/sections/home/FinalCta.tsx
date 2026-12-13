import { QuoteForm } from "@/components/forms/QuoteForm";
import { DrawLine } from "@/components/motion/DrawLine";
import { finalCta } from "@/lib/content";

/** 메인 1-9 · 마지막 CTA — ink 바탕, 왼쪽 문구 + 오른쪽 견적 양식(간단판) */
export function FinalCta() {
  return (
    <section id="quote" aria-labelledby="final-cta-title" className="on-ink scroll-mt-(--spacing-header) bg-ink py-16 md:py-24 lg:py-32">
      <div className="container-x">
        {/* 위 치수선 */}
        <div aria-hidden className="flex items-center">
          <span className="h-3 w-px bg-teal" />
          <DrawLine className="h-px flex-1 bg-teal/70" />
          <span className="h-3 w-px bg-teal" />
        </div>

        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:sticky lg:top-[calc(var(--spacing-header)+48px)] lg:col-span-5 lg:self-start lg:pt-2">
            <h2
              id="final-cta-title"
              className="text-[clamp(1.9375rem,1.2rem+2.6vw,3.0625rem)] leading-[1.25] font-extrabold tracking-[-0.025em] text-balance break-keep text-paper"
            >
              {finalCta.title.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p className="mt-5 max-w-[30rem] text-body text-pretty break-keep text-paper/80 md:text-lead">{finalCta.description}</p>

            <div className="@container mt-10 flex flex-col gap-3">
              <p className="text-label font-semibold tracking-[0.04em] text-teal">{finalCta.proofLabel}</p>
              <ul className="grid grid-cols-2 gap-2 [&>:last-child]:col-span-2 @lg:grid-cols-3 @lg:[&>:last-child]:col-span-1">
                {finalCta.proof.map((p) => (
                  <li
                    key={p}
                    className="flex min-h-11 items-center justify-center rounded-xs border border-paper/25 px-2 text-center text-[0.875rem] leading-none font-semibold whitespace-nowrap text-paper"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <QuoteForm variant="compact" />
          </div>
        </div>
      </div>
    </section>
  );
}

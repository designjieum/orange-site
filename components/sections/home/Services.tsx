import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { Reveal } from "@/components/motion/Reveal";
import { services, servicesSection } from "@/lib/content";

const hover = "duration-(--duration-hover) ease-(--ease-snap)";

/** 메인 1-3 · 서비스 9종 (큰 카드 2 + 작은 카드 7 + 상담 카드 1) */
export function Services() {
  const featured = services.filter((s) => servicesSection.featured.includes(s.key));
  const rest = services.filter((s) => !servicesSection.featured.includes(s.key));

  return (
    <section aria-labelledby="services-title" className="py-16 md:py-24 lg:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[40rem]">
            <p className="text-label font-bold tracking-[0.04em] text-teal-deep">{servicesSection.label}</p>
            <h2
              id="services-title"
              className="mt-4 text-[clamp(1.9375rem,1.3rem+2vw,2.4375rem)] leading-[1.25] font-extrabold tracking-[-0.025em] text-balance break-keep"
            >
              {servicesSection.title}
            </h2>
            <p className="mt-4 text-body text-pretty break-keep text-ink/75 md:text-lead">{servicesSection.description}</p>
          </div>
          <Link
            href={servicesSection.more.href}
            className={`group inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-sm text-body font-semibold whitespace-nowrap text-teal-deep transition-colors ${hover} hover:text-ink lg:self-auto`}
          >
            {servicesSection.more.label}
            <ArrowRight aria-hidden className={`size-4 transition-transform ${hover} group-hover:translate-x-1`} strokeWidth={2} />
          </Link>
        </div>

        {/* 큰 카드 2개 */}
        <ul className="mt-12 grid gap-4 md:mt-16 lg:grid-cols-2">
          {featured.map((s, i) => (
            <Reveal as="li" key={s.key} index={i}>
              <Link
                href={`/services/${s.key}`}
                className={`group relative flex h-full flex-col gap-6 rounded-xs border border-ink/20 p-6 transition-colors ${hover} hover:border-teal-deep sm:flex-row sm:items-start sm:justify-between md:p-10`}
              >
                <CornerMarks />
                <div className="flex min-h-full flex-col">
                  <TypeNo no={s.no} />
                  <h3 className="mt-4 text-h4 font-extrabold tracking-[-0.02em] break-keep md:text-h3">{s.name}</h3>
                  <p className="mt-3 max-w-[20em] text-body text-pretty break-keep text-ink/75">{s.summary}</p>
                  <span
                    className={`mt-8 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-teal-deep transition-colors ${hover} group-hover:text-ink`}
                  >
                    자세히 보기
                    <ArrowRight aria-hidden className={`size-4 transition-transform ${hover} group-hover:translate-x-1`} strokeWidth={2} />
                  </span>
                </div>
                <ServiceIcon
                  name={s.key}
                  className={`order-first size-16 shrink-0 text-teal-deep transition-transform ${hover} group-hover:-translate-y-1 sm:order-none sm:size-24 lg:size-28`}
                />
              </Link>
            </Reveal>
          ))}
        </ul>

        {/* 작은 카드 7개 + 상담 카드 */}
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((s, i) => (
            <Reveal as="li" key={s.key} index={i + 2}>
              <Link
                href={`/services/${s.key}`}
                className={`group relative flex h-full gap-4 rounded-xs border border-ink/20 p-5 transition-colors ${hover} hover:border-teal-deep sm:flex-col sm:gap-0 sm:p-6`}
              >
                <ServiceIcon name={s.key} className="size-11 shrink-0 text-teal-deep sm:size-12" />
                <div className="min-w-0 sm:mt-6">
                  <TypeNo no={s.no} />
                  <h3 className="mt-3 text-lead leading-[1.3] font-bold tracking-[-0.02em] break-keep">{s.name}</h3>
                  <p className="mt-2 text-body leading-[1.6] text-pretty break-keep text-ink/70">{s.summary}</p>
                </div>
                <ArrowUpRight
                  aria-hidden
                  className={`absolute top-5 right-5 size-5 text-ink/40 transition-[color,transform] ${hover} group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-deep sm:top-6 sm:right-6`}
                  strokeWidth={1.75}
                />
              </Link>
            </Reveal>
          ))}

          <Reveal as="li" index={rest.length + 2}>
            <div className="on-ink flex h-full flex-col rounded-xs bg-ink p-6">
              <h3 className="text-lead leading-[1.3] font-bold tracking-[-0.02em] text-balance break-keep text-paper">
                {servicesSection.helpCard.title}
              </h3>
              <p className="mt-2 text-body leading-[1.6] text-pretty break-keep text-paper/80">{servicesSection.helpCard.text}</p>
              <Link
                href={servicesSection.helpCard.cta.href}
                className={`mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-sm bg-amber px-5 text-[0.9375rem] font-bold whitespace-nowrap text-ink transition-[transform,background-color] ${hover} hover:bg-amber/85 active:translate-y-px sm:mt-auto`}
              >
                <MessageCircle aria-hidden className="size-[18px]" strokeWidth={2} />
                {servicesSection.helpCard.cta.label}
              </Link>
            </div>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}

function TypeNo({ no }: { no: string }) {
  return (
    <span className="block font-mono text-label font-medium tracking-[0.08em] text-teal-deep tabular-nums">
      TYPE {no}
    </span>
  );
}

/** 도면 재단 표시처럼 네 모서리에 짧은 꺾은 선 */
function CornerMarks() {
  const base = "pointer-events-none absolute size-3 border-teal";
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0">
      <span className={`${base} -top-px -left-px border-t-2 border-l-2`} />
      <span className={`${base} -top-px -right-px border-t-2 border-r-2`} />
      <span className={`${base} -bottom-px -left-px border-b-2 border-l-2`} />
      <span className={`${base} -right-px -bottom-px border-r-2 border-b-2`} />
    </span>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, MessageCircle } from "lucide-react";
import { ServiceDiagram } from "@/components/brand/ServiceDiagram";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { DrawLine } from "@/components/motion/DrawLine";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { DynamicHtml } from "@/components/DynamicHtml";
import { serviceWorksHtml } from "@/lib/works-html";
import { hasPublicFile } from "@/lib/assets";
import { faqs, seedWorks, serviceDetails, servicePage as sp, services, type ServiceKey } from "@/lib/content";
import { og } from "@/lib/og";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, faqLd, serviceLd } from "@/lib/structured-data";

const hover = "duration-(--duration-hover) ease-(--ease-snap)";
const WORKS_LIMIT = 6;

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ type: s.key }));
}

type Props = { params: Promise<{ type: string }> };

function find(type: string) {
  const service = services.find((s) => s.key === type);
  if (!service) return null;
  return { service, detail: serviceDetails[service.key as ServiceKey] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = find((await params).type);
  if (!found) return {};
  const { service, detail } = found;
  const image = hasPublicFile(detail.image.src) ? detail.image : null;
  const title = sp.meta.title(service.name);
  const description = sp.meta.description(service.name, service.summary);
  return {
    title,
    description,
    alternates: { canonical: `/services/${service.key}` },
    openGraph: og({
      title,
      description,
      url: `/services/${service.key}`,
      ...(image && { images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }] }),
    }),
  };
}

export default async function ServicePage({ params }: Props) {
  const found = find((await params).type);
  if (!found) notFound();
  const { service, detail } = found;
  const key = service.key;
  const contactHref = `/contact?type=${key}`;
  const imageReady = hasPublicFile(detail.image.src);
  const faqItems = detail.faqIds.map((id) => faqs.find((f) => f.id === id)).filter((f): f is (typeof faqs)[number] => !!f);
  const others = services.filter((s) => s.key !== key);

  return (
    <>
      <JsonLd data={serviceLd(service, imageReady ? detail.image.src : undefined)} />
      <JsonLd data={breadcrumbLd([{ label: sp.breadcrumbRoot.label, href: sp.breadcrumbRoot.href }, { label: service.name }])} />
      {faqItems.length > 0 && <JsonLd data={faqLd(faqItems)} />}
      {/* ① 히어로: 40:60, 사진은 오른쪽 화면 끝까지 */}
      <section aria-labelledby="service-title" className="relative overflow-hidden border-b border-ink/15">
        <div className="container-x grid lg:min-h-[min(44rem,calc(100svh-var(--spacing-header)))] lg:grid-cols-12">
          <div className="flex flex-col justify-center py-10 md:py-16 lg:col-span-5 lg:py-20 lg:pr-8">
            <nav aria-label="현재 위치">
              <ol className="flex flex-wrap items-center gap-1 text-[0.875rem] text-ink/65">
                <li>
                  <Link href={sp.breadcrumbRoot.href} className={`inline-flex min-h-11 items-center rounded-sm transition-colors ${hover} hover:text-teal-deep`}>
                    {sp.breadcrumbRoot.label}
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="size-3.5" strokeWidth={2} />
                </li>
                <li aria-current="page" className="font-semibold text-ink">
                  {service.name}
                </li>
              </ol>
            </nav>
            <p className="mt-6 font-mono text-label tracking-[0.1em] text-teal-deep md:mt-10">{sp.typeLabel(service.no)}</p>
            <h1
              id="service-title"
              className="mt-3 text-[clamp(2.4375rem,1.6rem+3.2vw,3.8125rem)] leading-[1.15] font-extrabold tracking-[-0.03em] text-balance break-keep text-ink"
            >
              {service.name}
            </h1>
            <p className="mt-5 max-w-[24em] text-body leading-[1.7] text-pretty break-keep text-ink/80 md:text-lead">{service.summary}</p>
            <Link
              href={contactHref}
              className={`mt-8 inline-flex h-14 w-full items-center justify-center gap-2.5 self-start rounded-sm bg-amber px-7 text-body font-bold whitespace-nowrap text-ink transition-[transform,background-color] ${hover} hover:bg-amber/85 active:translate-y-px md:w-auto`}
            >
              <MessageCircle aria-hidden className="size-5" strokeWidth={2} />
              {sp.cta}
            </Link>
          </div>
        </div>

        <div className="relative aspect-[4/3] md:aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:left-[48%] lg:aspect-auto">
          {imageReady ? (
            <img
              src={detail.image.src}
              alt={detail.image.alt}
              width={detail.image.width}
              height={detail.image.height}
              fetchPriority="high"
              className="size-full object-cover"
            />
          ) : (
            <div className="placeholder-hatch relative size-full">
              <p className="absolute top-4 left-4 max-w-[80%] text-label leading-[1.6] font-medium text-ink/60 lg:top-6 lg:left-6">
                {detail.image.src.split("/").pop()} · {detail.image.width}×{detail.image.height} (1:1)
                <br />
                {detail.image.alt}
              </p>
            </div>
          )}
          {/* 치수선 1개: 사진 아래쪽 */}
          <div aria-hidden className="absolute inset-x-6 bottom-6 flex items-center lg:inset-x-10 lg:bottom-10">
            <span className="h-3 w-px bg-paper" />
            <DrawLine className="h-px flex-1 bg-paper/80" delay={0.3} />
            <span className="h-3 w-px bg-paper" />
          </div>
        </div>
      </section>

      {/* ② 이럴 때 맞아요 */}
      <section aria-labelledby="fits-title" className="py-16 md:py-24">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <h2
            id="fits-title"
            className="text-[clamp(1.5625rem,1.1rem+1.6vw,2.4375rem)] leading-[1.3] font-extrabold tracking-[-0.025em] break-keep text-ink lg:col-span-4"
          >
            {sp.fitsTitle}
          </h2>
          <ol className="border-t border-ink/20 lg:col-span-8">
            {detail.fits.map((fit, i) => (
              <li key={fit} className="flex items-start gap-5 border-b border-ink/20 py-5 md:gap-8 md:py-6">
                <span className="flex h-[1.4em] shrink-0 items-center text-lead md:text-[1.5625rem]">
                  <span className="font-mono text-[0.9375rem] leading-none font-medium text-teal-deep tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </span>
                <span className="text-lead leading-[1.4] font-semibold text-balance break-keep text-ink md:text-[1.5625rem]">{fit}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ③ 구조 도면 (Blueprint 주연) */}
      <section
        aria-labelledby="diagram-title"
        className="border-y border-ink/15 bg-[linear-gradient(to_right,color-mix(in_oklab,var(--color-ink)_6%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--color-ink)_6%,transparent)_1px,transparent_1px)] bg-[size:24px_24px] py-16 md:py-24"
      >
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <figure className="border border-ink/20 bg-paper px-3 py-6 md:p-8 lg:col-span-8">
              <ServiceDiagram type={key} title={`${service.name} ${detail.diagram.title}`} />
            </figure>
            <div className="lg:col-span-4">
              <p className="font-mono text-label tracking-[0.1em] text-teal-deep">
                {sp.diagramLabel} · {sp.typeLabel(service.no)}
              </p>
              <h2
                id="diagram-title"
                className="mt-3 text-[clamp(1.5625rem,1.1rem+1.6vw,2.4375rem)] leading-[1.3] font-extrabold tracking-[-0.025em] text-balance break-keep text-ink"
              >
                {detail.diagram.title}
              </h2>
              <ol className="mt-6 grid gap-3">
                {detail.diagram.parts.map((part, i) => (
                  <li key={part.label} className="flex items-center gap-3 text-body leading-none text-ink">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full border border-teal-deep font-mono text-[0.6875rem] leading-none font-medium text-teal-deep">
                      {i + 1}
                    </span>
                    <span className="leading-[1.5] break-keep">{part.label}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 max-w-[30em] text-[0.9375rem] leading-[1.7] text-pretty break-keep text-ink/70">{detail.diagram.caption}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ④ 이 종류 시공사례 (없으면 비어 있음. 서버가 최신 글로 다시 채운다) */}
      <DynamicHtml slot="service-works" html={serviceWorksHtml(seedWorks, key, WORKS_LIMIT)} />

      {/* ⑤ 관련 FAQ */}
      <section aria-labelledby="faq-title" className="py-16 md:py-24">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2
              id="faq-title"
              className="text-[clamp(1.5625rem,1.1rem+1.6vw,2.4375rem)] leading-[1.3] font-extrabold tracking-[-0.025em] break-keep text-ink"
            >
              {sp.faqTitle}
            </h2>
            <Link
              href={sp.faqMore.href}
              className={`group mt-4 inline-flex min-h-11 items-center gap-2 rounded-sm text-body font-semibold text-teal-deep transition-colors ${hover} hover:text-ink`}
            >
              {sp.faqMore.label}
              <ArrowRight aria-hidden className={`size-4 transition-transform ${hover} group-hover:translate-x-1`} strokeWidth={2} />
            </Link>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={faqItems} />
          </div>
        </div>
      </section>

      {/* 다른 서비스 (내부 링크) */}
      <nav aria-labelledby="others-title" className="border-t border-ink/15 py-12 md:py-16">
        <div className="container-x">
          <h2 id="others-title" className="text-label font-bold tracking-[0.04em] text-teal-deep">
            {sp.other}
          </h2>
          <ul className="mt-5 grid grid-cols-2 gap-px border border-ink/15 bg-ink/15 sm:grid-cols-4">
            {others.map((s) => (
              <li key={s.key} className="bg-paper">
                <Link
                  href={`/services/${s.key}`}
                  className={`group flex h-full min-h-16 flex-col items-center justify-center gap-2 px-3 py-4 text-center text-[0.9375rem] font-semibold text-ink transition-colors lg:flex-row lg:justify-start lg:gap-3 lg:px-4 lg:py-3 lg:text-left ${hover} hover:bg-ink/4 hover:text-teal-deep`}
                >
                  <ServiceIcon name={s.key} className="size-7 shrink-0 text-ink/70 transition-colors group-hover:text-teal-deep" />
                  <span className="leading-[1.35] text-balance break-keep">{s.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* ⑥ CTA 띠 */}
      <CtaBand
        title={sp.band.title(service.name)}
        text={sp.band.text}
        cta={{ label: sp.cta, href: contactHref }}
        image={detail.image}
      />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { CtaBand } from "@/components/sections/CtaBand";
import { serviceDetails, services, servicesIndex as si } from "@/lib/content";
import { og } from "@/lib/og";

export const metadata: Metadata = {
  title: si.meta.title,
  description: si.meta.description,
  alternates: { canonical: "/services" },
  openGraph: og({ title: si.meta.title, description: si.meta.description, url: "/services" }),
};

const hover = "duration-(--duration-hover) ease-(--ease-snap)";

export default function ServicesPage() {
  const signs = services.filter((s) => s.group === "sign");
  const prints = services.filter((s) => s.group === "print");

  return (
    <>
      <section aria-labelledby="services-index-title" className="pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="container-x">
          <header className="max-w-[44rem]">
            <h1
              id="services-index-title"
              className="text-[clamp(1.9375rem,1.2rem+2.6vw,3.0625rem)] leading-[1.25] font-extrabold tracking-[-0.025em] text-balance break-keep text-ink"
            >
              {si.title}
            </h1>
            <p className="mt-4 text-body text-pretty break-keep text-ink/75 md:text-lead">{si.description}</p>
          </header>

          {/* 간판 8종: 2열 큰 행 */}
          <h2 className="mt-12 flex items-center gap-3 text-label font-bold tracking-[0.04em] text-teal-deep md:mt-16">
            {si.signGroup}
            <span className="font-mono font-medium text-ink/50 tabular-nums">{String(signs.length).padStart(2, "0")}</span>
          </h2>
          <ul className="mt-4 grid border-t border-ink/25 md:grid-cols-2 md:gap-x-10">
            {signs.map((s) => (
              <li key={s.key} className="border-b border-ink/20">
                <ServiceRow s={s} fits={serviceDetails[s.key].fits.slice(0, 2)} />
              </li>
            ))}
          </ul>

          {/* 인쇄물: 가로 띠 */}
          <h2 className="mt-14 flex items-center gap-3 text-label font-bold tracking-[0.04em] text-teal-deep md:mt-20">
            {si.printGroup}
            <span className="font-mono font-medium text-ink/50 tabular-nums">{String(prints.length).padStart(2, "0")}</span>
          </h2>
          {prints.map((s) => (
            <Link
              key={s.key}
              href={`/services/${s.key}`}
              className={`group mt-4 grid items-center gap-5 border border-ink/25 bg-ink/3 p-6 transition-colors md:grid-cols-[auto_1fr_auto] md:gap-8 md:p-8 ${hover} hover:border-teal-deep hover:bg-teal/8`}
            >
              <ServiceIcon name={s.key} className="size-12 text-ink transition-colors group-hover:text-teal-deep" />
              <div>
                <p className="flex items-center gap-3">
                  <span className="font-mono text-label leading-none text-teal-deep tabular-nums">{s.no}</span>
                  <span className="text-[1.5625rem] leading-[1.3] font-bold tracking-[-0.02em] text-ink">{s.name}</span>
                </p>
                <p className="mt-2 text-body text-pretty break-keep text-ink/75">{s.summary}</p>
                <p className="mt-1 text-[0.9375rem] break-keep text-ink/60">{si.printItems}</p>
              </div>
              <span className="inline-flex items-center gap-2 text-body font-semibold text-teal-deep">
                {si.detail}
                <ArrowRight aria-hidden className={`size-4 transition-transform ${hover} group-hover:translate-x-1`} strokeWidth={2} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand title={si.band.title} text={si.band.text} cta={si.band.cta} image={{ src: "/images/home/color-bg.webp" }} />
    </>
  );
}

function ServiceRow({ s, fits }: { s: (typeof services)[number]; fits: string[] }) {
  return (
    <Link href={`/services/${s.key}`} className="group block h-full py-6 md:py-8">
      {/* 윗줄: 아이콘 · 번호 · 이름 · 화살표 (가운데 높이 맞춤) */}
      <div className="flex items-center gap-4">
        <ServiceIcon name={s.key} className={`size-11 shrink-0 text-ink transition-colors ${hover} group-hover:text-teal-deep`} />
        <p className="flex min-w-0 flex-1 items-center gap-3">
          <span className="translate-y-px font-mono text-label leading-none text-teal-deep tabular-nums">{s.no}</span>
          <span className={`text-[1.5625rem] leading-none font-bold tracking-[-0.02em] break-keep text-ink transition-colors ${hover} group-hover:text-teal-deep`}>
            {s.name}
          </span>
        </p>
        <span className={`grid size-11 shrink-0 place-items-center rounded-xs border border-ink/20 text-ink transition-[background-color,border-color,color] ${hover} group-hover:border-teal-deep group-hover:bg-teal-deep group-hover:text-paper`}>
          <ArrowRight aria-hidden className="size-4" strokeWidth={2} />
        </span>
      </div>
      {/* 아랫줄: 설명 + 이럴 때 (전체 폭) */}
      <p className="mt-4 text-body text-pretty break-keep text-ink/75">{s.summary}</p>
      <ul className="mt-3 grid gap-1.5">
        {fits.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-[0.9375rem] leading-[1.6] break-keep text-ink/65">
            <span aria-hidden className="flex h-[1.6em] items-center">
              <span className="h-px w-2.5 bg-teal-deep" />
            </span>
            <span className="text-pretty">{f}</span>
          </li>
        ))}
      </ul>
    </Link>
  );
}

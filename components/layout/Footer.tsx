import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { contact, footer, regions, social } from "@/lib/content";

const hover = "duration-(--duration-hover) ease-(--ease-snap)";
const linkCls = `rounded-sm underline decoration-ink/25 underline-offset-4 transition-[color,text-decoration-color] ${hover} hover:text-teal-deep hover:decoration-teal-deep`;

/** 푸터 — 도면 오른쪽 아래 '표제란'처럼 1px 선으로 나눈 표 */
export function Footer() {
  return (
    <footer className="bg-paper pt-16 pb-[calc(88px+env(safe-area-inset-bottom))] md:pt-24 md:pb-16">
      <div className="container-x">
        <div className="min-w-0 border border-ink/25">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_2fr_1.2fr]">
            {/* 로고 */}
            <div className="flex flex-col gap-4 border-b border-ink/25 p-6 md:p-8 lg:border-r lg:border-b-0">
              <Logo />
            </div>

            {/* 사업자 정보 */}
            <div className="border-b border-ink/25 p-6 md:p-8 lg:border-r lg:border-b-0">
              <p className="text-label font-bold tracking-[0.04em] text-teal-deep">{footer.infoTitle}</p>
              <dl className="mt-4 grid grid-cols-1 text-[0.9375rem] leading-[1.6] min-[426px]:grid-cols-[auto_1fr] min-[426px]:gap-x-6 min-[426px]:gap-y-2">
                {footer.info.map((row) => (
                  <div key={row.label} className="contents">
                    <dt className="whitespace-nowrap text-ink/60">{row.label}</dt>
                    <dd className="min-w-0 break-keep text-ink [overflow-wrap:anywhere] max-[425px]:mb-3 max-[425px]:last:mb-0">
                      {"href" in row && row.href ? (
                        <a href={row.href} className={linkCls}>
                          {row.value}
                        </a>
                      ) : (
                        row.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* 상담 */}
            <div className="flex flex-col gap-4 p-6 md:p-8">
              <p className="text-label font-bold tracking-[0.04em] text-teal-deep">{footer.contactTitle}</p>
              <Link
                href={footer.cta.href}
                className={`inline-flex h-12 w-full items-center justify-center gap-2 self-start rounded-sm bg-amber px-5 md:w-auto md:px-8 lg:w-full text-[0.9375rem] font-bold whitespace-nowrap text-ink transition-[transform,background-color] ${hover} hover:bg-amber/85 active:translate-y-px`}
              >
                <MessageCircle aria-hidden className="size-[18px]" strokeWidth={2} />
                {footer.cta.label}
              </Link>
              <div className="text-[0.9375rem] leading-[1.6]">
                <a href={contact.tel} className={`font-semibold tabular-nums ${linkCls}`}>
                  {contact.phone}
                </a>
                <p className="mt-1 text-ink/70">
                  {footer.hoursLabel} {contact.hours}
                </p>
              </div>
              <ul className="flex flex-wrap gap-x-4 gap-y-1 text-[0.9375rem]">
                {social.map((s) => (
                  <li key={s.key}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center ${linkCls}`}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 표제란 아래 줄: 시공 지역 + 도면 번호 */}
          <div className="flex flex-col gap-3 border-t border-ink/25 px-6 py-4 md:flex-row md:items-center md:justify-between md:px-8">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="text-label font-bold tracking-[0.04em] text-teal-deep">{footer.areasTitle}</span>
              <ul className="flex flex-wrap gap-x-3">
                {regions.map((r) => (
                  <li key={r.key}>
                    <Link href={`/works/${r.key}`} className={`inline-flex min-h-11 items-center text-[0.9375rem] ${linkCls}`}>
                      {r.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <span className="font-mono text-label tracking-[0.08em] text-ink/50">{footer.sheet}</span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-label text-ink/60 md:flex-row md:items-center md:justify-between">
          <span>{footer.copyright}</span>
          <Link href={footer.privacy.href} className={`inline-flex min-h-11 items-center font-semibold text-ink/80 md:min-h-0 ${linkCls}`}>
            {footer.privacy.label}
          </Link>
        </div>
      </div>
    </footer>
  );
}

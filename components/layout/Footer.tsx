import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { footer, regions, social } from "@/lib/content";

const hover = "duration-(--duration-hover) ease-(--ease-snap)";
const linkCls = `rounded-sm transition-colors ${hover} hover:text-teal-deep`;

/**
 * 푸터 — 1px 선으로 나눈 네 줄. 줄마다 정해진 칸에만 놓여서 폭이 바뀌어도 섞이지 않는다.
 * 1 로고 / 2 시공 지역 / 3 사업자 정보 (라벨 열 정렬) / 4 링크·저작권
 */
export function Footer() {
  return (
    <footer className="bg-paper pt-16 pb-[calc(88px+env(safe-area-inset-bottom))] md:pt-20 md:pb-12">
      <div className="container-x">
        {/* 1. 로고 */}
        <div className="border-t border-ink/25 pt-8">
          <Logo />
        </div>

        {/* 2. 시공 지역 */}
        <div className="mt-8 grid gap-2 border-t border-ink/15 pt-4 text-[0.9375rem] md:grid-cols-[7rem_1fr] md:items-center md:gap-x-6">
          <span className="text-label font-bold tracking-[0.04em] text-teal-deep">{footer.areasTitle}</span>
          <div className="flex flex-col md:flex-row md:flex-wrap md:items-center md:gap-x-5">
            <ul className="-ml-1 flex flex-wrap">
              {regions.map((r) => (
                <li key={r.key}>
                  <Link
                    href={`/works/${r.key}`}
                    className={`inline-flex min-h-11 items-center px-1.5 underline decoration-ink/25 underline-offset-4 ${linkCls} hover:decoration-teal-deep`}
                  >
                    {r.name}
                  </Link>
                </li>
              ))}
            </ul>
            <span className="whitespace-nowrap text-ink/70">{footer.areasExtra}</span>
          </div>
        </div>

        {/* 3. 사업자 정보 — 라벨 열을 맞춘 표 (모바일 1쌍씩, md 이상 2쌍씩, 주소는 한 줄 전체) */}
        <div className="mt-4 grid gap-2 border-t border-ink/15 pt-4 text-label leading-[1.6] md:grid-cols-[7rem_1fr] md:gap-x-6">
          <span className="font-bold tracking-[0.04em] text-ink/60">{footer.infoTitle}</span>
          <dl className="grid grid-cols-[6.5rem_1fr] gap-x-3 gap-y-1 text-ink/70 md:max-w-[40rem] md:grid-cols-[auto_1fr_auto_1fr] md:gap-x-4">
            {footer.info.map((row, i) => {
              const last = i === footer.info.length - 1;
              return (
                <div key={row.label} className="contents">
                  <dt className="text-ink/45">{row.label}</dt>
                  <dd className={`min-w-0 break-keep ${last ? "md:col-span-3" : ""}`}>
                    {"href" in row && row.href ? (
                      <a href={row.href} className={`[overflow-wrap:anywhere] ${linkCls}`}>
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>

        {/* 4. 링크 + 저작권 */}
        <div className="mt-4 flex flex-col gap-1 border-t border-ink/15 pt-2 text-label text-ink/60 md:flex-row-reverse md:items-center md:justify-between">
          <ul className="-ml-2 flex flex-wrap md:ml-0 md:-mr-2">
            <li>
              <Link href={footer.privacy.href} className={`inline-flex min-h-11 items-center px-2 font-semibold text-ink/80 ${linkCls}`}>
                {footer.privacy.label}
              </Link>
            </li>
            {social.map((s) => (
              <li key={s.key}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center px-2 ${linkCls}`}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <span>{footer.copyright}</span>
        </div>
      </div>
    </footer>
  );
}

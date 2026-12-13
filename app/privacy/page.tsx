import type { Metadata } from "next";
import { privacyPage, type PolicyBlock } from "@/lib/content";
import { og } from "@/lib/og";

export const metadata: Metadata = {
  title: privacyPage.meta.title,
  description: privacyPage.meta.description,
  alternates: { canonical: "/privacy" },
  openGraph: og({ title: privacyPage.meta.title, description: privacyPage.meta.description, url: "/privacy" }),
};

const hover = "duration-(--duration-hover) ease-(--ease-snap)";
const num = (i: number) => String(i + 1).padStart(2, "0");
const linkCls = `rounded-sm underline decoration-ink/25 underline-offset-4 transition-[color,text-decoration-color] ${hover} hover:text-teal-deep hover:decoration-teal-deep`;

/** 표 안의 전화번호·이메일·홈페이지 주소는 바로 누를 수 있게 */
function Cell({ text }: { text: string }) {
  if (/^[\d-]{3,13}$/.test(text)) {
    return (
      <a href={`tel:${text.replace(/-/g, "")}`} className={`tabular-nums ${linkCls}`}>
        {text}
      </a>
    );
  }
  if (/^[\w.+-]+@[\w-]+\.[\w.]+$/.test(text)) {
    return (
      <a href={`mailto:${text}`} className={linkCls}>
        {text}
      </a>
    );
  }
  if (/^(www\.)?[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(text) && !text.includes(" ")) {
    return (
      <a href={`https://${text}`} target="_blank" rel="noopener noreferrer" className={linkCls}>
        {text}
      </a>
    );
  }
  return <>{text}</>;
}

export default function PrivacyPage() {
  const { sections } = privacyPage;
  return (
    <article aria-labelledby="privacy-title" className="py-12 md:py-20 lg:py-24">
      <div className="container-x">
        {/* 제목 */}
        <header className="border-b border-ink/20 pb-8 md:pb-12">
          <h1
            id="privacy-title"
            className="text-[clamp(1.9375rem,1.2rem+2.6vw,3.0625rem)] leading-[1.25] font-extrabold tracking-[-0.025em] text-balance break-keep text-ink"
          >
            {privacyPage.title}
          </h1>
          <p className="mt-4 max-w-[40em] text-body text-pretty break-keep text-ink/75 md:text-lead">{privacyPage.description}</p>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.9375rem]">
            <span className="text-label font-bold tracking-[0.04em] text-teal-deep">{privacyPage.effectiveLabel}</span>
            <span className="text-ink">{privacyPage.effectiveDate}</span>
          </p>
        </header>

        <div className="mt-10 grid gap-10 md:mt-12 lg:grid-cols-12 lg:gap-8">
          {/* 목차: 데스크톱에서 따라옴 */}
          <nav aria-label={privacyPage.tocLabel} className="lg:col-span-3">
            <div className="lg:sticky lg:top-[calc(var(--spacing-header)+32px)]">
              <p className="text-label font-bold tracking-[0.04em] text-teal-deep">{privacyPage.tocLabel}</p>
              <ol className="mt-3 grid gap-x-6 border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-1">
                {sections.map((s, i) => (
                  <li key={s.id} className="border-b border-ink/15">
                    <a
                      href={`#${s.id}`}
                      className={`group flex min-h-11 items-center gap-3 rounded-sm py-2 text-[0.9375rem] text-ink/80 transition-colors ${hover} hover:text-teal-deep`}
                    >
                      <span className="font-mono text-label leading-none text-ink/50 tabular-nums transition-colors group-hover:text-teal-deep">
                        {num(i)}
                      </span>
                      <span className="leading-[1.4] break-keep">{s.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          {/* 본문 */}
          <div className="min-w-0 lg:col-span-9 lg:pl-8">
            {sections.map((s, i) => (
              <section
                key={s.id}
                id={s.id}
                aria-labelledby={`${s.id}-title`}
                className="scroll-mt-[calc(var(--spacing-header)+24px)] border-t border-ink/20 py-8 first:border-t-0 first:pt-0 md:py-10"
              >
                <h2 id={`${s.id}-title`} className="flex items-start gap-3 text-[1.5625rem] font-bold tracking-[-0.02em] text-ink">
                  <span className="flex h-[1.3em] shrink-0 items-center">
                    <span className="font-mono text-[0.9375rem] leading-none font-medium tracking-normal text-teal-deep tabular-nums">
                      {num(i)}
                    </span>
                  </span>
                  <span className="leading-[1.3] text-balance break-keep">{s.title}</span>
                </h2>
                <div className="mt-5 grid gap-4">
                  {s.blocks.map((b, j) => (
                    <Block key={j} block={b} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

function Block({ block }: { block: PolicyBlock }) {
  if (block.type === "p") {
    return <p className="max-w-[40em] text-body leading-[1.75] text-pretty break-keep text-ink/85">{block.text}</p>;
  }
  if (block.type === "list") {
    return (
      <ul className="grid max-w-[40em] gap-2">
        {block.items.map((item) => (
          <li key={item} className="flex gap-3 text-body leading-[1.75] break-keep text-ink/85">
            <span aria-hidden className="mt-[0.85em] h-px w-3 shrink-0 bg-teal-deep" />
            <span className="text-pretty">{item}</span>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <>
      {/* 태블릿 이상: 표 */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse border-y border-ink/25 text-left text-[0.9375rem] leading-[1.6]">
          <thead>
            <tr className="border-b border-ink/25">
              {block.head.map((h) => (
                <th key={h} scope="col" className="px-4 py-3 text-label font-bold whitespace-nowrap text-teal-deep first:pl-0">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, r) => (
              <tr key={r} className="border-b border-ink/12 last:border-b-0">
                {row.map((cell, c) => (
                  <td key={c} className={`px-4 py-3 align-top break-keep whitespace-pre-line first:pl-0 ${c === 0 ? "font-semibold text-ink" : "text-ink/85"}`}>
                    <Cell text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* 모바일: 줄마다 카드 */}
      <div className="grid gap-3 md:hidden">
        {block.rows.map((row, r) => (
          <dl key={r} className="border-t border-ink/25 pt-3 text-[0.9375rem] leading-[1.6]">
            {row.map((cell, c) =>
              c === 0 ? (
                <dt key={c} className="font-semibold break-keep whitespace-pre-line text-ink">
                  {cell}
                </dt>
              ) : (
                <div key={c} className="mt-2 grid grid-cols-[6.5rem_1fr] gap-3">
                  <dt className="text-label leading-[1.85] font-semibold text-ink/60">{block.head[c]}</dt>
                  <dd className="break-keep whitespace-pre-line text-ink/85">
                    <Cell text={cell} />
                  </dd>
                </div>
              ),
            )}
          </dl>
        ))}
      </div>
    </>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DrawLine } from "@/components/motion/DrawLine";
import { worries } from "@/lib/content";

/** 메인 1-2 · 간판 알아볼 때 가장 많이 묻는 세 가지에 바로 답하는 띠 */
export function Worries() {
  return (
    <section aria-labelledby="worries-title" className="on-ink bg-teal-deep py-16 md:py-24">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2
            id="worries-title"
            className="max-w-[18em] text-[clamp(1.5625rem,1.2rem+1.2vw,1.9375rem)] leading-[1.3] font-extrabold tracking-[-0.02em] text-balance break-keep text-paper"
          >
            {worries.title}
          </h2>
          <Link
            href={worries.more.href}
            className="group inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-sm text-body font-semibold whitespace-nowrap text-paper transition-colors duration-(--duration-hover) ease-(--ease-snap) hover:text-paper/80 md:self-auto"
          >
            {worries.more.label}
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform duration-(--duration-hover) ease-(--ease-snap) group-hover:translate-x-1"
              strokeWidth={2}
            />
          </Link>
        </div>

        <ol className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-3 lg:gap-12">
          {worries.items.map((item, i) => (
            <li key={item.no}>
              {/* 도면 선: 번호 칸 + 그어지는 선 */}
              <div className="flex items-center gap-3">
                <span className="font-mono text-label font-medium tracking-[0.08em] text-paper/75 tabular-nums">
                  {item.no}
                </span>
                <DrawLine className="h-px flex-1 bg-paper/40" delay={i * 0.12} />
                <span aria-hidden className="h-2.5 w-px bg-paper/40" />
              </div>
              <h3 className="mt-6 text-h4 font-bold tracking-[-0.02em] text-balance break-keep text-paper">
                {item.question}
              </h3>
              <p className="mt-3 max-w-[24em] text-body text-pretty break-keep text-paper/85">{item.answer}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

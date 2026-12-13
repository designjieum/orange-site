import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProcessIcon } from "@/components/brand/ProcessIcon";
import { DrawLine } from "@/components/motion/DrawLine";
import { processSummary } from "@/lib/content";

/**
 * 메인 1-6 · 진행과정 요약
 * 1024px 이상: 가로 5단계, 단계 사이 선이 왼쪽부터 차례로 그어진다.
 * 미만: 세로 타임라인 (번호 칸은 제목 첫 줄 높이 가운데에 맞춤).
 */
export function ProcessSummary() {
  const last = processSummary.steps.length - 1;
  return (
    <section aria-labelledby="process-title" className="py-16 md:py-24 lg:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-label font-bold tracking-[0.04em] text-teal-deep">{processSummary.label}</p>
            <h2
              id="process-title"
              className="mt-4 text-[clamp(1.9375rem,1.3rem+2vw,2.4375rem)] leading-[1.25] font-extrabold tracking-[-0.025em] text-balance break-keep"
            >
              {processSummary.title}
            </h2>
          </div>
          <Link
            href={processSummary.more.href}
            className="group inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-sm text-body font-semibold whitespace-nowrap text-teal-deep transition-colors duration-(--duration-hover) ease-(--ease-snap) hover:text-ink lg:self-auto"
          >
            {processSummary.more.label}
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform duration-(--duration-hover) ease-(--ease-snap) group-hover:translate-x-1"
              strokeWidth={2}
            />
          </Link>
        </div>

        <ol className="mt-12 lg:mt-16 lg:grid lg:grid-cols-5">
          {processSummary.steps.map((step, i) => (
            <li key={step.no} className="grid grid-cols-[3rem_1fr] gap-x-5 lg:block">
              {/* 번호 칸 + 다음 단계로 이어지는 선 */}
              <div className="flex flex-col items-center lg:flex-row">
                <span
                  className={`grid size-12 shrink-0 place-items-center border ${
                    i === 0 ? "border-teal bg-teal text-ink" : "border-ink/30 bg-paper text-teal-deep"
                  }`}
                >
                  <ProcessIcon name={step.icon} className="size-7" />
                </span>
                {i < last && (
                  <>
                    <DrawLine axis="y" className="min-h-6 w-px flex-1 bg-ink/25 lg:hidden" delay={i * 0.15} />
                    <DrawLine className="hidden h-px flex-1 bg-ink/25 lg:block" delay={i * 0.15} />
                  </>
                )}
              </div>

              <div className={`lg:mt-6 lg:pr-6 ${i < last ? "pb-10 lg:pb-0" : ""}`}>
                {/* 모바일: STEP 라벨(13px)+간격(8px)+제목 첫 줄(26px) 묶음을 아이콘 칸(48px) 높이 가운데에 맞춤 → 0.5px, 사실상 0 */}
                <p className="font-mono text-label leading-none font-medium tracking-[0.08em] text-teal-deep tabular-nums">
                  STEP {step.no}
                </p>
                <h3 className="mt-2 text-lead leading-[1.3] font-bold tracking-[-0.02em] break-keep">{step.title}</h3>
                <p className="mt-2 max-w-[22em] text-body text-pretty break-keep text-ink/75">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

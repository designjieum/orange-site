"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { ProcessIcon } from "@/components/brand/ProcessIcon";
import type { ProcessIconKey } from "@/lib/content";

type Step = {
  no: string;
  icon: ProcessIconKey;
  title: string;
  text: string;
  owner: string;
  us: string;
  time: string;
};

/**
 * 진행과정 단계 목록 — 데스크톱에서는 왼쪽 세로 치수선이 스크롤에 따라 아래로 그어진다.
 * aside: 특정 단계 옆에 붙는 내용 (3단계 시안 사진)
 */
export function ProcessSteps({
  steps,
  labels,
  aside,
}: {
  steps: Step[];
  labels: { owner: string; us: string; time: string };
  aside?: { index: number; node: React.ReactNode };
}) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 70%"] });

  return (
    <div className="relative lg:pl-24">
      {/* 세로 치수선 (데스크톱) */}
      <div aria-hidden className="absolute top-0 bottom-0 left-8 hidden w-px lg:block">
        <span className="absolute -left-1.5 top-0 h-px w-3 bg-teal-deep" />
        <span className="absolute inset-0 bg-ink/12" />
        <motion.span
          className="absolute inset-0 origin-top bg-teal-deep"
          style={reduce ? undefined : { scaleY: scrollYProgress }}
        />
        <span className="absolute -left-1.5 bottom-0 h-px w-3 bg-teal-deep" />
      </div>

      <ol ref={ref} className="border-t border-ink/20">
        {steps.map((s, i) => (
          <li key={s.no} className="grid gap-6 border-b border-ink/20 py-10 md:py-14 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              {/* 번호 · 아이콘 · 제목 (보이는 가운데 맞춤) */}
              <div className="flex items-center gap-4">
                <span className="font-mono text-[0.9375rem] leading-none font-medium text-teal-deep tabular-nums">STEP {s.no}</span>
                <span className="grid size-12 shrink-0 place-items-center border border-ink/20 bg-paper text-ink">
                  <ProcessIcon name={s.icon} className="size-7" />
                </span>
              </div>
              <h2 className="mt-5 text-[clamp(1.5625rem,1.1rem+1.6vw,2.4375rem)] leading-[1.25] font-extrabold tracking-[-0.025em] break-keep text-ink">
                {s.title}
              </h2>
              <p className="mt-3 max-w-[32em] text-body leading-[1.7] text-pretty break-keep text-ink/80 md:text-lead">{s.text}</p>
              {aside?.index === i && <div className="mt-8">{aside.node}</div>}
            </div>

            {/* 오른쪽: 사장님 / 저희 / 걸리는 시간 */}
            <div className="lg:col-span-7 lg:pt-[4.25rem]">

              <dl className="grid gap-px border border-ink/15 bg-ink/15 sm:grid-cols-2">
                <div className="bg-paper p-5 md:p-6">
                  <dt className="text-label font-bold tracking-[0.04em] text-teal-deep">{labels.owner}</dt>
                  <dd className="mt-3 text-body leading-[1.6] text-pretty break-keep text-ink">{s.owner}</dd>
                </div>
                <div className="bg-paper p-5 md:p-6">
                  <dt className="text-label font-bold tracking-[0.04em] text-teal-deep">{labels.us}</dt>
                  <dd className="mt-3 text-body leading-[1.6] text-pretty break-keep text-ink">{s.us}</dd>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 bg-paper px-5 py-4 sm:col-span-2 md:px-6">
                  <dt className="text-label font-bold tracking-[0.04em] text-ink/60">{labels.time}</dt>
                  <dd className="text-[0.9375rem] text-ink/80">{s.time}</dd>
                </div>
              </dl>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

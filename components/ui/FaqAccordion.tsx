"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import type { Faq } from "@/lib/content";

const hover = "duration-(--duration-hover) ease-(--ease-snap)";

/** 자주 묻는 질문 아코디언 — 여러 개를 동시에 열 수 있음, 키보드·스크린리더 대응 */
export function FaqAccordion({ items, headingLevel = 3 }: { items: Faq[]; headingLevel?: 2 | 3 }) {
  const uid = useId();
  const [open, setOpen] = useState<Set<string>>(new Set());
  const Heading = `h${headingLevel}` as "h2" | "h3";
  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <ul className="border-t border-ink/20">
      {items.map((item) => {
        const isOpen = open.has(item.id);
        const panelId = `${uid}-${item.id}`;
        return (
          <li key={item.id} id={`faq-${item.id}`} className="scroll-mt-[calc(var(--spacing-header)+24px)] border-b border-ink/20">
            <Heading className="m-0">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className={`group flex min-h-16 w-full items-start gap-4 rounded-sm py-5 text-left transition-colors ${hover} hover:text-teal-deep`}
              >
                <span className="flex h-[1.5em] shrink-0 items-center text-body md:text-lead">
                  <span className="font-mono text-label leading-none font-medium text-teal-deep">Q</span>
                </span>
                <span className="flex-1 text-body leading-[1.5] font-semibold text-balance break-keep md:text-lead">{item.q}</span>
                <span className="flex h-[1.5em] shrink-0 items-center text-body md:text-lead">
                  <Plus
                    aria-hidden
                    className={`size-5 text-ink/60 transition-transform ${hover} group-hover:text-teal-deep ${isOpen ? "rotate-45" : ""}`}
                    strokeWidth={1.75}
                  />
                </span>
              </button>
            </Heading>
            <div
              id={panelId}
              role="region"
              aria-label={item.q}
              className={`grid transition-[grid-template-rows] duration-300 ease-(--ease-out-expo) ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <p className="max-w-[40em] pr-9 pb-6 pl-8 text-body leading-[1.75] text-pretty break-keep text-ink/80">{item.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

"use client";

import { useEffect } from "react";

/**
 * 메인 시공사례 탭 동작 (탭 HTML은 서버가 만든다).
 * 1024px 이상: 왼쪽 세로 탭 / 미만: 가로로 등분된 탭. 선택 표시는 aria-selected 로 CSS가 처리.
 * 사진은 화면에 들어오거나 탭이 바뀌면 아래에서 위로 걷히며 드러난다.
 */
export function WorksTabsEnhancer() {
  useEffect(() => {
    const root = document.getElementById("slot-home-works");
    if (!root) return;
    const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    const panels = [...root.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    const reveal = (panel: HTMLElement) => {
      for (const li of panel.querySelectorAll<HTMLElement>(".works-reveal")) {
        li.classList.remove("is-in");
        void li.offsetWidth; // 다시 걷히게 초기 상태로
        io.observe(li);
      }
    };
    if (!reduce) {
      root.setAttribute("data-reveal-ready", "");
      panels.filter((p) => !p.hidden).forEach(reveal);
    }

    const select = (i: number, focus: boolean) => {
      tabs.forEach((t, j) => {
        const on = i === j;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = root.querySelector<HTMLElement>(`#${t.getAttribute("aria-controls")}`);
        if (panel) {
          panel.hidden = !on;
          if (on && !reduce) reveal(panel);
        }
      });
      if (focus) tabs[i].focus();
    };
    const onClick = (e: Event) => {
      const i = tabs.indexOf((e.target as Element).closest('[role="tab"]') as HTMLButtonElement);
      if (i >= 0) select(i, false);
    };
    const onKey = (e: KeyboardEvent) => {
      const i = tabs.indexOf((e.target as Element).closest('[role="tab"]') as HTMLButtonElement);
      if (i < 0) return;
      const n = tabs.length;
      const map: Record<string, number> = { ArrowRight: (i + 1) % n, ArrowDown: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, ArrowUp: (i - 1 + n) % n, Home: 0, End: n - 1 };
      if (!(e.key in map)) return;
      e.preventDefault();
      select(map[e.key], true);
    };
    root.addEventListener("click", onClick);
    root.addEventListener("keydown", onKey);
    return () => {
      root.removeEventListener("click", onClick);
      root.removeEventListener("keydown", onKey);
      io.disconnect();
    };
  }, []);
  return null;
}

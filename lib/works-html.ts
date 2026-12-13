/**
 * 시공사례 HTML 만들기 (공용).
 * 같은 함수를 두 곳에서 쓴다.
 *  1) 빌드 때: 페이지의 '채워 넣는 자리(DynamicHtml)'에 처음 들어갈 HTML
 *  2) Cloudflare Functions: 방문할 때마다 D1의 최신 글로 같은 자리를 다시 채움
 * 그래서 화면 모양은 여기 한 곳만 고치면 된다. 이 파일은 브라우저·Next 전용 기능을 쓰지 않는다.
 */
import {
  areas,
  isRegionKey,
  regionName,
  regionPage as rp,
  servicePage as sp,
  services,
  typePage as tp,
  workDetail as wd,
  workTitle,
  workTypeName,
  workTypes,
  worksPage as wp,
  worksSection as ws,
  type RegionKey,
  type Work,
  type WorkTypeKey,
} from "./content";

/* ---------- 기본 도구 ---------- */
export const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const hover = "duration-(--duration-hover) ease-(--ease-snap)";
const svg = (paths: string, cls: string) =>
  `<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}">${paths}</svg>`;
const arrowRight = (cls: string) => svg('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', cls);
const chevronLeft = (cls: string) => svg('<path d="m15 18-6-6 6-6"/>', cls);
const chevronRight = (cls: string) => svg('<path d="m9 18 6-6-6-6"/>', cls);
const chevronSmall = svg('<path d="m9 18 6-6-6-6"/>', "size-3.5");

export const workHref = (w: Work) => `/works/${w.id}`;
const typesText = (w: Work) => w.types.map(workTypeName).join(" · ");
const pad = (id: string) => (/^\d+$/.test(id) ? id.padStart(2, "0") : id);

/** 메인 고정 글을 앞으로 (나머지는 받은 순서 = 최신순) */
export const pinnedFirst = (list: Work[]) => [...list.filter((w) => w.pinned), ...list.filter((w) => !w.pinned)];

export type WorksQuery = { region?: string; type?: string; page?: number };

function img(w: Work, cls: string, eager = false) {
  const i = w.image;
  return `<img src="${esc(i.src)}" alt="${esc(i.alt)}" width="${i.width}" height="${i.height}" loading="${eager ? "eager" : "lazy"}" decoding="async" class="${cls}">`;
}

/* ---------- 카드 · 격자 (밝은 바탕) ---------- */
export function cardHtml(w: Work, eager = false) {
  return `<a href="${workHref(w)}" class="group block rounded-xs"><div class="aspect-[3/4] overflow-hidden bg-ink/5">${img(
    w,
    "size-full object-cover saturate-[0.92] transition-transform duration-500 ease-(--ease-out-expo) group-hover:scale-[1.03]",
    eager,
  )}</div><p class="mt-3 text-label leading-[1.4] font-semibold tracking-[0.02em] text-teal-deep">${esc(w.place)} · ${esc(typesText(w))}</p><p class="mt-2 text-[0.9375rem] leading-[1.4] font-semibold break-keep text-ink transition-colors md:text-body ${hover} group-hover:text-teal-deep">${esc(workTitle(w))}</p></a>`;
}

type More = { label: string; text: string; href: string };

/** 사진 격자. 사례가 1~2개면 남는 칸을 '더 보기' 칸으로 채운다 */
export function gridHtml(items: Work[], more?: More) {
  const n = items.length;
  const tile =
    more && n > 0 && n < 3
      ? `<li class="${n === 1 ? "col-span-2" : "col-span-2 md:col-span-1"}"><a href="${esc(more.href)}" class="group flex h-full min-h-40 flex-col justify-between gap-6 border border-ink/20 bg-ink/3 p-5 transition-colors md:p-8 ${hover} hover:border-teal-deep hover:bg-teal/8"><span class="max-w-[22em] text-body leading-[1.6] font-semibold text-pretty break-keep text-ink md:text-[1.5625rem] md:leading-[1.45] md:tracking-[-0.02em]">${esc(more.text)}</span><span class="inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-teal-deep md:text-body">${esc(more.label)}${arrowRight(`size-4 shrink-0 transition-transform ${hover} group-hover:translate-x-1`)}</span></a></li>`
      : "";
  return `<ul class="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 md:gap-y-12">${items
    .map((w) => `<li>${cardHtml(w)}</li>`)
    .join("")}${tile}</ul>`;
}

/* ---------- 목록 + 조건 칩 + 쪽 나눔 ---------- */
type Axis = "region" | "type";
const matches = (w: Work, axis: Axis, key: string) =>
  axis === "region" ? (key === "other" ? w.regionKey === null : w.regionKey === key) : (w.types as string[]).includes(key);

function axisOptions(axis: Axis, works: Work[]) {
  const present = new Set(axis === "region" ? works.map((w) => w.regionKey ?? "other") : works.flatMap((w) => w.types as string[]));
  const all =
    axis === "region"
      ? [...areas.map((r) => ({ key: r.key as string, name: r.name })), { key: "other", name: wp.other }]
      : workTypes.map((t) => ({ key: t.key as string, name: t.name }));
  return all.filter((o) => present.has(o.key));
}

function qs(q: WorksQuery) {
  const p = new URLSearchParams();
  if (q.region) p.set("region", q.region);
  if (q.type) p.set("type", q.type);
  if (q.page && q.page > 1) p.set("page", String(q.page));
  const s = p.toString();
  return s ? `?${s}` : "";
}

/**
 * works: 이 페이지에 속한 사례 전체 (최신순)
 * axes: 보여줄 조건 칩 / basePath: 칩·쪽 링크가 붙는 주소
 */
export function browserHtml(works: Work[], axes: Axis[], query: WorksQuery, basePath: string) {
  const sel: WorksQuery = {};
  const opts = Object.fromEntries(axes.map((a) => [a, axisOptions(a, works)])) as Record<Axis, { key: string; name: string }[]>;
  for (const a of axes) {
    const v = query[a];
    if (v && opts[a].some((o) => o.key === v)) sel[a] = v;
  }
  const filtered = works.filter((w) => axes.every((a) => !sel[a] || matches(w, a, sel[a]!)));
  const pages = Math.max(1, Math.ceil(filtered.length / wp.perPage));
  const current = Math.min(Math.max(1, query.page ?? 1), pages);
  const shown = filtered.slice((current - 1) * wp.perPage, current * wp.perPage);
  const href = (q: WorksQuery) => `${basePath}${qs(q)}`;

  const chipRows = axes
    .filter((a) => opts[a].length > 0)
    .map((a) => {
      const label = a === "region" ? wp.regionLabel : wp.typeLabel;
      const chips = [{ key: "", name: wp.all }, ...opts[a]]
        .map((o) => {
          const active = (sel[a] ?? "") === o.key;
          return `<li><a href="${esc(href({ ...sel, [a]: o.key || undefined, page: 1 }))}#works-list"${active ? ' aria-current="true"' : ""} class="inline-flex min-h-11 items-center rounded-xs border px-3 text-[0.9375rem] font-medium whitespace-nowrap transition-[background-color,border-color,color] md:px-4 ${hover} ${
            active ? "border-ink bg-ink text-paper" : "border-ink/25 bg-paper text-ink hover:border-ink/50"
          }">${esc(o.name)}</a></li>`;
        })
        .join("");
      return `<div class="grid gap-2 md:grid-cols-[4rem_1fr] md:items-start"><p class="text-label leading-[2.75rem] font-bold tracking-[0.04em] text-teal-deep">${label}</p><div class="chip-scroll -mx-(--gutter) overflow-x-auto px-(--gutter) md:mx-0 md:overflow-visible md:px-0"><ul class="flex w-max gap-2 md:w-auto md:flex-wrap">${chips}</ul></div></div>`;
    })
    .join("");

  const list =
    shown.length > 0
      ? `<ul class="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 md:gap-y-12">${shown
          .map((w, i) => `<li>${cardHtml(w, i < 3)}</li>`)
          .join("")}</ul>`
      : `<div class="mt-6 flex flex-col items-start gap-4 border border-ink/20 p-6 md:p-8"><p class="text-body break-keep text-ink/80">${esc(wp.noResult)}</p><a href="${esc(basePath)}#works-list" class="inline-flex min-h-11 items-center rounded-sm text-body font-semibold text-teal-deep underline underline-offset-4 transition-colors ${hover} hover:text-ink">${esc(wp.reset)}</a></div>`;

  const pageBtn = "grid size-11 place-items-center rounded-xs";
  const pager =
    pages > 1
      ? `<nav aria-label="쪽 이동" class="mt-12 flex items-center justify-center gap-1">${
          current > 1
            ? `<a href="${esc(href({ ...sel, page: current - 1 }))}#works-list" aria-label="${wp.prev}" class="${pageBtn} text-ink transition-colors ${hover} hover:bg-ink/5">${chevronLeft("size-4")}</a>`
            : `<span aria-hidden="true" class="${pageBtn} text-ink opacity-30">${chevronLeft("size-4")}</span>`
        }${Array.from({ length: pages }, (_, i) => i + 1)
          .map((p) =>
            p === current
              ? `<span aria-current="page" aria-label="${wp.pageLabel(p)}" class="${pageBtn} bg-ink font-mono text-[0.9375rem] text-paper tabular-nums">${p}</span>`
              : `<a href="${esc(href({ ...sel, page: p }))}#works-list" aria-label="${wp.pageLabel(p)}" class="${pageBtn} font-mono text-[0.9375rem] text-ink tabular-nums transition-colors ${hover} hover:bg-ink/5">${p}</a>`,
          )
          .join("")}${
          current < pages
            ? `<a href="${esc(href({ ...sel, page: current + 1 }))}#works-list" aria-label="${wp.next}" class="${pageBtn} text-ink transition-colors ${hover} hover:bg-ink/5">${chevronRight("size-4")}</a>`
            : `<span aria-hidden="true" class="${pageBtn} text-ink opacity-30">${chevronRight("size-4")}</span>`
        }</nav>`
      : "";

  return `${chipRows ? `<div class="grid gap-4 border-y border-ink/20 py-5">${chipRows}</div>` : ""}<p id="works-list" class="mt-6 scroll-mt-[calc(var(--spacing-header)+24px)] font-mono text-label text-ink/60 tabular-nums">${wp.count(
    filtered.length,
  )}</p>${list}${pager}`;
}

/* ---------- 지역 페이지: 사례 목록 + 많은 종류 ---------- */
export function regionWorksHtml(all: Work[], key: RegionKey, query: WorksQuery) {
  const name = regionName(key);
  const items = all.filter((w) => w.regionKey === key);
  if (items.length === 0) {
    return `<div class="border border-ink/20 p-6 md:p-10"><p class="text-lead leading-[1.5] font-bold break-keep text-ink">${esc(
      rp.empty.title(name),
    )}</p><p class="mt-2 text-body text-pretty break-keep text-ink/75">${esc(rp.empty.text)}</p></div>`;
  }
  const counts = new Map<string, number>();
  for (const w of items) for (const t of w.types) if (t !== "etc") counts.set(t, (counts.get(t) ?? 0) + 1);
  const popular = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);
  const popularHtml = popular.length
    ? `<div class="mt-16 md:mt-20"><h2 class="text-label font-bold tracking-[0.04em] text-teal-deep">${esc(
        rp.popularTitle(name),
      )}</h2><ul class="mt-4 grid gap-px border border-ink/15 bg-ink/15 sm:grid-cols-3">${popular
        .map(([k, n]) => {
          const s = services.find((x) => x.key === k);
          if (!s) return "";
          return `<li class="bg-paper"><a href="/services/${k}" class="group flex min-h-16 items-center justify-between gap-3 px-5 py-4 transition-colors ${hover} hover:bg-ink/4"><span class="flex items-center gap-3"><span class="text-body font-semibold text-ink transition-colors group-hover:text-teal-deep">${esc(
            s.name,
          )}</span><span class="font-mono text-label text-ink/50 tabular-nums">${wp.count(n)}</span></span>${arrowRight(
            `size-4 text-teal-deep transition-transform ${hover} group-hover:translate-x-1`,
          )}</a></li>`;
        })
        .join("")}</ul></div>`
    : "";
  return browserHtml(items, ["type"], query, `/works/${key}`) + popularHtml;
}

/* ---------- 종류 페이지 ---------- */
export function typeWorksHtml(all: Work[], key: WorkTypeKey, query: WorksQuery) {
  const items = all.filter((w) => w.types.includes(key));
  if (items.length === 0) {
    return `<div class="border border-ink/20 p-6 md:p-10"><p class="text-lead leading-[1.5] font-bold break-keep text-ink">${esc(
      tp.empty(workTypeName(key)),
    )}</p></div>`;
  }
  return browserHtml(items, ["region"], query, `/works/type/${key}`);
}

/* ---------- 서비스 상세: 이 종류 시공사례 (없으면 빈 문자열) ---------- */
export function serviceWorksHtml(all: Work[], key: WorkTypeKey, limit: number) {
  const items = all.filter((w) => w.types.includes(key)).slice(0, limit);
  if (items.length === 0) return "";
  const name = workTypeName(key);
  return `<section aria-labelledby="works-title" class="border-b border-ink/15 py-16 md:py-24"><div class="container-x"><div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"><h2 id="works-title" class="text-[clamp(1.5625rem,1.1rem+1.6vw,2.4375rem)] leading-[1.3] font-extrabold tracking-[-0.025em] break-keep text-ink">${esc(
    sp.worksTitle(name),
  )}</h2><a href="/works/type/${key}" class="group inline-flex min-h-11 items-center gap-2 self-start rounded-sm text-body font-semibold text-teal-deep transition-colors md:self-auto ${hover} hover:text-ink">${esc(
    sp.worksMore.label,
  )}${arrowRight(`size-4 transition-transform ${hover} group-hover:translate-x-1`)}</a></div><div class="mt-10">${gridHtml(items, sp.worksFill)}</div></div></section>`;
}

/* ---------- 메인: 지역 탭 + 사진 (어두운 바탕) ---------- */
export function homeWorksHtml(all: Work[]) {
  const tabs = [
    { key: "all", label: ws.allTab, items: all, more: null as null | { label: string; href: string } },
    ...areas.map((r) => ({
      key: r.key as string,
      label: r.name,
      items: all.filter((w) => w.regionKey === r.key),
      // 지역 페이지가 있는 5곳은 지역 페이지로, 그 밖은 사례 목록의 지역 조건으로
      more: { label: ws.regionMore(r.name), href: isRegionKey(r.key) ? `/works/${r.key}` : `/works?region=${r.key}#works-list` },
    })),
    { key: "other", label: wp.other, items: all.filter((w) => w.regionKey === null), more: { label: ws.regionMore(wp.other), href: "/works?region=other#works-list" } },
  ];
  const link = (label: string, href: string) =>
    `<a href="${esc(href)}" class="group inline-flex min-h-11 items-center gap-2 rounded-sm text-body font-semibold text-teal transition-colors ${hover} hover:text-paper">${esc(
      label,
    )}${arrowRight(`size-4 transition-transform ${hover} group-hover:translate-x-1`)}</a>`;

  const tabButtons = tabs
    .map(
      (t, i) =>
        `<button type="button" role="tab" id="works-tab-${t.key}" aria-selected="${i === 0}" aria-controls="works-panel-${t.key}" tabindex="${
          i === 0 ? 0 : -1
        }" data-tab="${t.key}" class="group relative flex min-h-12 items-center justify-center border-b border-paper/15 text-[0.875rem] font-semibold whitespace-nowrap text-paper/60 transition-colors ${hover} hover:text-paper aria-selected:text-paper sm:text-[0.9375rem] lg:justify-between lg:pr-1 lg:pl-4 lg:text-body"><span>${esc(
          t.label,
        )}</span><span class="hidden font-mono text-label text-paper/40 tabular-nums group-aria-selected:text-teal lg:inline">${String(t.items.length).padStart(
          2,
          "0",
        )}</span><span aria-hidden="true" class="absolute inset-x-0 -bottom-px h-0.5 origin-center scale-x-0 bg-teal transition-transform ${hover} group-aria-selected:scale-100 lg:inset-x-auto lg:top-0 lg:bottom-0 lg:left-0 lg:h-auto lg:w-0.5 lg:origin-top lg:scale-x-100 lg:scale-y-0 lg:group-aria-selected:scale-100"></span></button>`,
    )
    .join("");

  const panels = tabs
    .map((t, i) => {
      const items = pinnedFirst(t.items).slice(0, ws.limit);
      const body = items.length
        ? `<ul class="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6">${items
            .map(
              (w, j) =>
                `<li class="works-reveal" style="--i:${j}"><a href="${workHref(w)}" class="group block rounded-xs"><div class="reveal-clip relative aspect-[3/4] overflow-hidden bg-paper/5">${img(
                  w,
                  "reveal-scale size-full object-cover saturate-[0.92]",
                )}</div><p class="mt-3 text-label font-semibold tracking-[0.02em] text-teal">${esc(w.place)}</p><p class="mt-2 text-[0.9375rem] leading-[1.4] font-semibold break-keep text-paper transition-colors md:text-body ${hover} group-hover:text-teal">${esc(
                  w.business,
                )} · ${esc(w.work)}</p></a></li>`,
            )
            .join("")}</ul>${t.more ? `<div class="mt-10 flex justify-end border-t border-paper/15 pt-6">${link(t.more.label, t.more.href)}</div>` : ""}`
        : `<div class="flex min-h-64 flex-col items-start justify-center gap-6 border border-dashed border-paper/25 p-8 md:p-12"><p class="max-w-[24em] text-lead text-pretty break-keep text-paper/85">${esc(
            ws.empty.text(t.label),
          )}</p>${link(ws.empty.cta.label, ws.empty.cta.href)}</div>`;
      return `<div id="works-panel-${t.key}" role="tabpanel" aria-labelledby="works-tab-${t.key}"${i === 0 ? "" : " hidden"}>${body}</div>`;
    })
    .join("");

  return `<div class="grid gap-10 lg:grid-cols-12 lg:gap-8"><div class="lg:col-span-3"><p class="text-label font-bold tracking-[0.04em] text-teal">${esc(
    ws.label,
  )}</p><h2 id="works-title" class="mt-4 text-[clamp(1.9375rem,1.3rem+2vw,2.4375rem)] leading-[1.25] font-extrabold tracking-[-0.025em] text-balance break-keep text-paper lg:text-h3">${esc(
    ws.title,
  )}</h2><p class="mt-4 text-body text-pretty break-keep text-paper/75">${esc(ws.description)}</p><div class="mt-6">${link(
    ws.more.label,
    ws.more.href,
  )}</div><div role="tablist" aria-label="${esc(
    ws.tabsLabel,
  )}" class="mt-10 grid grid-cols-5 lg:mt-12 lg:grid-cols-1 lg:border-t lg:border-paper/15">${tabButtons}</div></div><div class="lg:col-span-9">${panels}</div></div>`;
}

/* ---------- 사례 상세 ---------- */
export function detailHtml(w: Work, all: Work[]) {
  const region = regionName(w.regionKey);
  const title = workTitle(w);
  const local = isRegionKey(w.regionKey);
  const sameRegion = w.regionKey ? all.filter((x) => x.id !== w.id && x.regionKey === w.regionKey).slice(0, 3) : [];
  const mainType = w.types[0];
  const sameType = all.filter((x) => x.id !== w.id && x.types.includes(mainType) && !sameRegion.includes(x)).slice(0, 3);
  const u = "underline decoration-ink/25 underline-offset-4 transition-colors hover:text-teal-deep";

  const crumbs = [
    `<li class="flex items-center gap-1"><a href="/works" class="inline-flex min-h-11 items-center rounded-sm transition-colors ${hover} hover:text-teal-deep">${wd.rootLabel}</a></li>`,
    ...(local
      ? [
          `<li class="flex items-center gap-1">${chevronSmall}<a href="/works/${w.regionKey}" class="inline-flex min-h-11 items-center rounded-sm transition-colors ${hover} hover:text-teal-deep">${esc(region)}</a></li>`,
        ]
      : []),
    `<li class="flex items-center gap-1">${chevronSmall}<span aria-current="page" class="font-semibold break-keep text-ink">${esc(title)}</span></li>`,
  ].join("");

  const rows: [string, string][] = [
    [wd.rows.region, local ? `<a href="/works/${w.regionKey}" class="${u}">${esc(w.place)}</a>` : esc(w.place)],
    [
      wd.rows.type,
      `<span class="flex flex-wrap gap-x-2">${w.types
        .map((t, i) => `<span><a href="/works/type/${t}" class="${u}">${esc(workTypeName(t))}</a>${i < w.types.length - 1 ? " ·" : ""}</span>`)
        .join("")}</span>`,
    ],
    [wd.rows.business, esc(w.business)],
    [wd.rows.work, esc(w.work)],
    ...(w.date ? ([[wd.rows.date, `<time datetime="${esc(w.date)}" class="font-mono tabular-nums">${esc(w.date.replace(/-/g, "."))}</time>`]] as [string, string][]) : []),
  ];

  const photos = w.photos?.length ? w.photos : [w.image];
  const photoHtml = photos
    .map(
      (p, i) =>
        `<div class="overflow-hidden bg-ink/5"${i === 0 ? ' style="aspect-ratio:3/4"' : ""}><img src="${esc(p.src)}" alt="${esc(p.alt)}" width="${p.width}" height="${p.height}"${
          i === 0 ? ' fetchpriority="high"' : ' loading="lazy"'
        } decoding="async" class="${i === 0 ? "size-full object-cover" : "h-auto w-full"} saturate-[0.92]"></div>`,
    )
    .join("");

  const body = w.body?.trim()
    ? `<div class="mt-8 grid gap-4">${w.body
        .trim()
        .split(/\n{2,}/)
        .map((para) => `<p class="max-w-[40em] text-body leading-[1.7] text-pretty break-keep whitespace-pre-line text-ink/85">${esc(para)}</p>`)
        .join("")}</div>`
    : "";

  const related = [
    { title: w.regionKey ? wd.sameRegion(region) : "", items: sameRegion },
    { title: wd.sameType(workTypeName(mainType)), items: sameType },
  ]
    .filter((g) => g.items.length > 0)
    .map(
      (g) =>
        `<section class="mt-16 border-t border-ink/15 pt-10 md:mt-20 md:pt-12"><h2 class="text-[clamp(1.5625rem,1.1rem+1.6vw,2.4375rem)] leading-[1.3] font-extrabold tracking-[-0.025em] break-keep text-ink">${esc(
          g.title,
        )}</h2><div class="mt-8">${gridHtml(g.items, g.items.length < 3 ? { label: wd.back, text: wp.description, href: "/works" } : undefined)}</div></section>`,
    )
    .join("");

  return `<nav aria-label="현재 위치"><ol class="flex flex-wrap items-center gap-1 text-[0.875rem] text-ink/65">${crumbs}</ol></nav><div class="mt-6 grid gap-8 md:mt-10 lg:grid-cols-12 lg:gap-12"><figure class="grid gap-4 lg:col-span-7">${photoHtml}</figure><div class="lg:col-span-5 lg:pt-4"><div class="lg:sticky lg:top-[calc(var(--spacing-header)+32px)]"><p class="font-mono text-label tracking-[0.1em] text-teal-deep">WORK ${esc(
    pad(w.id),
  )}</p><h1 id="work-title" class="mt-3 text-[clamp(1.9375rem,1.2rem+2.6vw,3.0625rem)] leading-[1.25] font-extrabold tracking-[-0.025em] text-balance break-keep text-ink">${esc(
    `${w.place} ${title}`,
  )}</h1><dl class="mt-8 border-t border-ink/25">${rows
    .map(([k, v]) => `<div class="grid grid-cols-[5rem_1fr] gap-4 border-b border-ink/15 py-4 text-body"><dt class="font-semibold text-ink/60">${k}</dt><dd class="break-keep text-ink">${v}</dd></div>`)
    .join("")}</dl>${body}<a href="/works" class="group mt-6 inline-flex min-h-11 items-center gap-2 rounded-sm text-body font-semibold text-teal-deep transition-colors ${hover} hover:text-ink">${esc(
    wd.back,
  )}${arrowRight(`size-4 transition-transform ${hover} group-hover:translate-x-1`)}</a></div></div></div>${related}`;
}

/* ---------- 검색용 문구 (지역·종류·상세) ---------- */
export function regionMeta(all: Work[], key: RegionKey) {
  const name = regionName(key);
  const items = all.filter((w) => w.regionKey === key);
  return { description: rp.meta.description(name, items.slice(0, 3).map(workTitle)), noindex: items.length === 0, image: items[0]?.image.src };
}
export function typeMeta(all: Work[], key: WorkTypeKey) {
  const name = workTypeName(key);
  const items = all.filter((w) => w.types.includes(key));
  return { description: tp.meta.description(name, items.slice(0, 3).map(workTitle)), noindex: items.length === 0, image: items[0]?.image.src };
}
export function detailMeta(w: Work) {
  return { title: wd.meta.title(w), description: wd.meta.description(w), image: w.image.src, url: workHref(w) };
}

/* 새 글 상세의 틀: Functions가 /works/{번호} 요청 때 /works/post 를 받아 아래 표시를 실제 값으로 바꾼다 */
export const DETAIL_TEMPLATE = "post";
export const DETAIL_TOKENS = { title: "__WORK_TITLE__", desc: "__WORK_DESC__", id: "__WORK_ID__", img: "__WORK_IMG__" };

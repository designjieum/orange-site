import type { Env } from "./env";

/**
 * 정적으로 만든 페이지 틀(out/*.html)을 받아, 채워 넣는 자리([data-slot])를 최신 HTML로 바꿔 보낸다.
 * 디자인은 빌드한 페이지 그대로이고 글 내용만 바뀐다. 검색엔진도 완성된 HTML을 받는다.
 */
export type PageOptions = {
  slots: Record<string, string>;
  /** 사례가 없는 페이지: 검색 제외 (HTTP 헤더로 보냄) */
  noindex?: boolean;
  /**
   * 페이지 안 글자 바꾸기 { 빌드 때 값: 지금 값 } — 제목·설명 같은 메타 정보.
   * 화면 복원용 데이터(<script>)에도 같은 값이 들어 있어서 함께 바꿔야 브라우저가 옛 값으로 되돌리지 않는다.
   */
  replace?: Record<string, string>;
  status?: number;
};

const replaceAll = (s: string, map: Record<string, string>, enc: (v: string) => string) => {
  for (const [k, v] of Object.entries(map)) if (k !== v) s = s.split(enc(k)).join(enc(v));
  return s;
};
const same = (v: string) => v;
// <script> 안 (Next가 화면 복원에 쓰는 데이터): JSON 문자열 안의 JS 문자열이라 두 번 이스케이프
const scriptEnc = (v: string) => JSON.stringify(JSON.stringify(v).slice(1, -1)).slice(1, -1).replace(/</g, "\\u003c");

export async function renderPage(request: Request, env: Env, assetPath: string, opt: PageOptions): Promise<Response> {
  const asset = await env.ASSETS.fetch(new Request(new URL(assetPath, request.url), { method: "GET" }));
  if (!asset.ok) return asset;

  const map = opt.replace ?? {};
  const keys = Object.keys(map).filter((k) => k && k !== map[k]);
  let rw = new HTMLRewriter();

  for (const [slot, html] of Object.entries(opt.slots)) {
    rw = rw.on(`[data-slot="${slot}"]`, { element: (el) => void el.setInnerContent(html, { html: true }) });
  }
  if (keys.length) {
    rw = rw.on("meta, link", {
      element: (el) => {
        for (const a of ["content", "href"]) {
          const v = el.getAttribute(a);
          if (v && keys.some((k) => v.includes(k))) el.setAttribute(a, replaceAll(v, map, same));
        }
      },
    });
    // <title> 과 <script> 의 글자는 조각으로 나뉘어 올 수 있어 모았다가 한 번에 바꾼다
    for (const sel of ["title", "script"]) {
      let buf = "";
      rw = rw.on(sel, {
        text: (t) => {
          buf += t.text;
          t.remove();
          if (t.lastInTextNode) {
            t.after(sel === "title" ? replaceAll(buf, map, same) : replaceAll(buf, map, scriptEnc), { html: sel === "script" });
            buf = "";
          }
        },
      });
    }
  }

  const headers = new Headers(asset.headers);
  headers.delete("etag");
  headers.delete("content-length");
  headers.set("content-type", "text/html; charset=utf-8");
  // 새 글이 바로 보이도록 HTML은 저장해 두지 않는다 (매번 최신 글로 만든다)
  headers.set("cache-control", "public, max-age=0, must-revalidate");
  if (opt.noindex) headers.set("x-robots-tag", "noindex, follow");
  return rw.transform(new Response(asset.body, { status: opt.status ?? 200, headers }));
}

/** 없는 주소: 사이트의 404 페이지를 404 상태로 */
export async function notFound(request: Request, env: Env) {
  const page = await env.ASSETS.fetch(new Request(new URL("/404", request.url)));
  return new Response(page.body, { status: 404, headers: { "content-type": "text/html; charset=utf-8" } });
}

export function readQuery(request: Request) {
  const u = new URL(request.url);
  const page = Number(u.searchParams.get("page"));
  return {
    region: u.searchParams.get("region")?.slice(0, 20) || undefined,
    type: u.searchParams.get("type")?.slice(0, 20) || undefined,
    page: Number.isFinite(page) && page > 0 ? Math.floor(page) : 1,
  };
}

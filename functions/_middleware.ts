import { adminEmail } from "./_lib/access";
import type { Ctx } from "./_lib/env";

/**
 * 모든 Functions 요청 앞에서
 * 1) 관리자 주소(/admin, /api/admin)는 로그인 확인
 * 2) 최신 글이 들어가는 페이지의 '화면 전환용 데이터(.txt)'는 404로 돌려 브라우저가 페이지를 새로 받게 한다.
 *    (빌드 때 만든 데이터에는 새 글이 없어서, 그대로 쓰면 옛 목록이 보이기 때문)
 */
const DYNAMIC_DATA = /^\/(index\.txt|__next\.|works(\.txt|\/)|services\/[^/]+(\.txt|\/))/;

export const onRequest = async (ctx: Ctx) => {
  const { pathname } = new URL(ctx.request.url);

  if (/^\/(admin(\.txt|\/|$)|api\/admin\/)/.test(pathname)) {
    const who = await adminEmail(ctx.request, ctx.env);
    if (!who) {
      return pathname.startsWith("/api/")
        ? new Response(JSON.stringify({ error: "관리자 로그인이 필요해요." }), { status: 401, headers: { "content-type": "application/json; charset=utf-8" } })
        : new Response("관리자만 들어올 수 있어요.", { status: 403, headers: { "content-type": "text/plain; charset=utf-8" } });
    }
    const res = await ctx.next();
    const out = new Response(res.body, res);
    out.headers.set("cache-control", "no-store");
    out.headers.set("x-robots-tag", "noindex, nofollow");
    return out;
  }

  if (pathname.endsWith(".txt") && DYNAMIC_DATA.test(pathname)) {
    return new Response("", { status: 404, headers: { "cache-control": "no-store" } });
  }
  return ctx.next();
};

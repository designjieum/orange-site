import { regions, type RegionKey } from "../../lib/content";
import { DETAIL_TEMPLATE, DETAIL_TOKENS as T, detailHtml, detailMeta, regionMeta, regionWorksHtml } from "../../lib/works-html";
import type { Ctx } from "../_lib/env";
import { fallbackWorks, listWorks } from "../_lib/posts";
import { notFound, readQuery, renderPage } from "../_lib/render";

/** /works/{지역} 지역 페이지 · /works/{번호} 사례 상세 */
export const onRequestGet = async ({ request, env, params, next }: Ctx<"slug">) => {
  const slug = String(params.slug);
  if (slug === DETAIL_TEMPLATE) return notFound(request, env);
  const works = await listWorks(env);
  if (!works) return next();

  if (regions.some((r) => r.key === slug)) {
    const key = slug as RegionKey;
    const m = regionMeta(works, key);
    return renderPage(request, env, `/works/${key}`, {
      slots: { "region-works": regionWorksHtml(works, key, readQuery(request)) },
      replace: { [regionMeta(fallbackWorks, key).description]: m.description },
      noindex: m.noindex,
    });
  }

  if (/^\d{1,9}$/.test(slug)) {
    const w = works.find((x) => x.id === String(Number(slug)));
    if (!w) return notFound(request, env);
    if (slug !== w.id) return Response.redirect(new URL(`/works/${w.id}`, request.url).toString(), 301);
    const m = detailMeta(w);
    return renderPage(request, env, `/works/${DETAIL_TEMPLATE}`, {
      slots: { "work-detail": detailHtml(w, works) },
      replace: { [T.title]: m.title, [T.desc]: m.description, [T.id]: w.id, [T.img]: m.image.replace(/^\//, "") },
    });
  }
  return notFound(request, env);
};

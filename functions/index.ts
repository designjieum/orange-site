import type { Ctx } from "./_lib/env";
import { listWorks } from "./_lib/posts";
import { renderPage } from "./_lib/render";
import { homeWorksHtml } from "../lib/works-html";

/** 메인: 최근 시공사례 탭을 최신 글로 */
export const onRequestGet = async ({ request, env, next }: Ctx) => {
  const works = await listWorks(env);
  if (!works) return next();
  return renderPage(request, env, "/", { slots: { "home-works": homeWorksHtml(works) } });
};

import { services, type ServiceKey } from "../../lib/content";
import { serviceWorksHtml } from "../../lib/works-html";
import type { Ctx } from "../_lib/env";
import { listWorks } from "../_lib/posts";
import { renderPage } from "../_lib/render";

/** 서비스 상세의 '이 종류 시공사례' 를 최신 글로 */
export const onRequestGet = async ({ request, env, params, next }: Ctx<"type">) => {
  const key = String(params.type) as ServiceKey;
  if (!services.some((s) => s.key === key)) return next();
  const works = await listWorks(env);
  if (!works) return next();
  return renderPage(request, env, `/services/${key}`, { slots: { "service-works": serviceWorksHtml(works, key, 6) } });
};

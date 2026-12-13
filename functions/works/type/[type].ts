import { workTypes, type WorkTypeKey } from "../../../lib/content";
import { typeMeta, typeWorksHtml } from "../../../lib/works-html";
import type { Ctx } from "../../_lib/env";
import { fallbackWorks, listWorks } from "../../_lib/posts";
import { notFound, readQuery, renderPage } from "../../_lib/render";

export const onRequestGet = async ({ request, env, params, next }: Ctx<"type">) => {
  const key = String(params.type) as WorkTypeKey;
  if (!workTypes.some((t) => t.key === key)) return notFound(request, env);
  const works = await listWorks(env);
  if (!works) return next();
  const m = typeMeta(works, key);
  return renderPage(request, env, `/works/type/${key}`, {
    slots: { "type-works": typeWorksHtml(works, key, readQuery(request)) },
    replace: { [typeMeta(fallbackWorks, key).description]: m.description },
    noindex: m.noindex,
  });
};

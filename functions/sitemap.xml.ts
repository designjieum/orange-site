import { sitemapXml } from "../lib/sitemap";
import type { Ctx } from "./_lib/env";
import { listWorks } from "./_lib/posts";

/** 새 글이 올라가면 바로 사이트맵에 들어간다 */
export const onRequestGet = async ({ env, next }: Ctx) => {
  const works = await listWorks(env);
  if (!works) return next();
  return new Response(sitemapXml(works), { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=300" } });
};

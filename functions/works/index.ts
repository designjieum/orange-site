import type { Ctx } from "../_lib/env";
import { listWorks } from "../_lib/posts";
import { readQuery, renderPage } from "../_lib/render";
import { browserHtml } from "../../lib/works-html";

/** /works?region=&type=&page= : 조건에 맞는 목록을 서버에서 만들어 보낸다 */
export const onRequestGet = async ({ request, env, next }: Ctx) => {
  const works = await listWorks(env);
  if (!works) return next();
  return renderPage(request, env, "/works", { slots: { works: browserHtml(works, ["region", "type"], readQuery(request), "/works") } });
};

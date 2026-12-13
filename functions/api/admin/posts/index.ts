import { json, sameOrigin, type Ctx } from "../../../_lib/env";
import { ORDER, parsePost, type PostRow } from "../../../_lib/posts";

/** GET 전체 글 (숨김 포함) · POST 새 글 */
export const onRequestGet = async ({ env }: Ctx) => {
  if (!env.DB) return json({ error: "D1(DB) 연결이 필요해요." }, 503);
  const { results } = await env.DB.prepare(`SELECT * FROM posts ${ORDER}`).all<PostRow>();
  return json({ posts: results });
};

export const onRequestPost = async ({ request, env }: Ctx) => {
  if (!sameOrigin(request)) return json({ error: "forbidden" }, 403);
  if (!env.DB) return json({ error: "D1(DB) 연결이 필요해요." }, 503);
  const r = parsePost(await request.json<Record<string, unknown>>().catch(() => ({})));
  if (!r.ok) return json({ error: r.error }, 422);
  const v = r.value;
  const row = await env.DB.prepare(
    `INSERT INTO posts (work_date, region, place, business, work, types, body, photos, pinned, published)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id`,
  )
    .bind(v.work_date, v.region, v.place, v.business, v.work, JSON.stringify(v.types), v.body, JSON.stringify(v.photos), v.pinned ? 1 : 0, v.published ? 1 : 0)
    .first<{ id: number }>();
  return json({ id: row?.id }, 201);
};

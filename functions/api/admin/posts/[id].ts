import { json, sameOrigin, type Ctx } from "../../../_lib/env";
import { parsePost, type PostRow } from "../../../_lib/posts";

const mediaKeys = (photos: string) => {
  try {
    return (JSON.parse(photos) as { src: string }[]).map((p) => p.src).filter((s) => s.startsWith("/media/")).map((s) => s.slice("/media/".length));
  } catch {
    return [];
  }
};

/** PUT 고치기 (메인 고정·숨김만 바꿀 때는 { pinned } / { published } 만 보내도 됨) · DELETE 지우기 */
export const onRequestPut = async ({ request, env, params, waitUntil }: Ctx<"id">) => {
  if (!sameOrigin(request)) return json({ error: "forbidden" }, 403);
  if (!env.DB) return json({ error: "D1(DB) 연결이 필요해요." }, 503);
  const id = Number(params.id);
  const old = await env.DB.prepare("SELECT * FROM posts WHERE id = ?").bind(id).first<PostRow>();
  if (!old) return json({ error: "글을 찾을 수 없어요." }, 404);
  const body = await request.json<Record<string, unknown>>().catch(() => ({}) as Record<string, unknown>);

  const keys = Object.keys(body);
  if (keys.length > 0 && keys.every((k) => k === "pinned" || k === "published")) {
    await env.DB.prepare("UPDATE posts SET pinned = ?, published = ?, updated_at = datetime('now') WHERE id = ?")
      .bind(body.pinned === undefined ? old.pinned : body.pinned ? 1 : 0, body.published === undefined ? old.published : body.published ? 1 : 0, id)
      .run();
    return json({ ok: true });
  }

  const r = parsePost(body);
  if (!r.ok) return json({ error: r.error }, 422);
  const v = r.value;
  await env.DB.prepare(
    `UPDATE posts SET work_date = ?, region = ?, place = ?, business = ?, work = ?, types = ?, body = ?, photos = ?, pinned = ?, published = ?, updated_at = datetime('now') WHERE id = ?`,
  )
    .bind(v.work_date, v.region, v.place, v.business, v.work, JSON.stringify(v.types), v.body, JSON.stringify(v.photos), v.pinned ? 1 : 0, v.published ? 1 : 0, id)
    .run();
  // 글에서 빠진 사진은 저장소에서도 지운다
  const keep = new Set(mediaKeys(JSON.stringify(v.photos)));
  const gone = mediaKeys(old.photos).filter((k) => !keep.has(k));
  if (gone.length && env.MEDIA) waitUntil(env.MEDIA.delete(gone));
  return json({ ok: true });
};

export const onRequestDelete = async ({ request, env, params, waitUntil }: Ctx<"id">) => {
  if (!sameOrigin(request)) return json({ error: "forbidden" }, 403);
  if (!env.DB) return json({ error: "D1(DB) 연결이 필요해요." }, 503);
  const id = Number(params.id);
  const old = await env.DB.prepare("SELECT photos FROM posts WHERE id = ?").bind(id).first<{ photos: string }>();
  if (!old) return json({ error: "글을 찾을 수 없어요." }, 404);
  await env.DB.prepare("DELETE FROM posts WHERE id = ?").bind(id).run();
  const keys = mediaKeys(old.photos);
  if (keys.length && env.MEDIA) waitUntil(env.MEDIA.delete(keys));
  return json({ ok: true });
};

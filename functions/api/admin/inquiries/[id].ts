import { json, sameOrigin, type Ctx } from "../../../_lib/env";

/** PATCH { status: new | contacted | done } · DELETE */
export const onRequestPatch = async ({ request, env, params }: Ctx<"id">) => {
  if (!sameOrigin(request)) return json({ error: "forbidden" }, 403);
  if (!env.DB) return json({ error: "D1(DB) 연결이 필요해요." }, 503);
  const { status } = await request.json<{ status?: string }>().catch(() => ({ status: undefined }));
  if (!status || !["new", "contacted", "done"].includes(status)) return json({ error: "상태 값이 올바르지 않아요." }, 422);
  await env.DB.prepare("UPDATE inquiries SET status = ? WHERE id = ?").bind(status, Number(params.id)).run();
  return json({ ok: true });
};

export const onRequestDelete = async ({ request, env, params }: Ctx<"id">) => {
  if (!sameOrigin(request)) return json({ error: "forbidden" }, 403);
  if (!env.DB) return json({ error: "D1(DB) 연결이 필요해요." }, 503);
  await env.DB.prepare("DELETE FROM inquiries WHERE id = ?").bind(Number(params.id)).run();
  return json({ ok: true });
};

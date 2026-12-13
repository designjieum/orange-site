import { json, type Ctx } from "../../../_lib/env";

/** GET 문의 목록 (최신순, 6개월 보관) + 상태별 개수 */
export const onRequestGet = async ({ request, env }: Ctx) => {
  if (!env.DB) return json({ error: "D1(DB) 연결이 필요해요." }, 503);
  const status = new URL(request.url).searchParams.get("status");
  const where = status && ["new", "contacted", "done"].includes(status) ? "WHERE status = ?" : "";
  const stmt = env.DB.prepare(`SELECT * FROM inquiries ${where} ORDER BY COALESCE(updated_at, created_at) DESC LIMIT 300`);
  const [{ results }, counts] = await Promise.all([
    (where ? stmt.bind(status) : stmt).all(),
    env.DB.prepare("SELECT status, COUNT(*) AS n FROM inquiries GROUP BY status").all<{ status: string; n: number }>(),
  ]);
  return json({ inquiries: results, counts: Object.fromEntries(counts.results.map((c) => [c.status, c.n])) });
};

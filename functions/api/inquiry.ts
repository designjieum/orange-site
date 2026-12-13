/**
 * POST /api/inquiry — 견적 양식 → 문의함(D1) 저장 (알림 메일은 보내지 않음, 관리자 문의함에서 확인)
 *
 * Cloudflare Pages 설정 화면에서 연결할 것 (코드에 넣지 않음)
 *   D1 바인딩  DB  (migrations/0001_inquiries.sql 실행)
 *
 * 같은 연락처로 30분 안에 다시 보내면(완료 화면의 '내용 고치기' 등) 새로 만들지 않고 기존 문의를 덮어쓴다.
 * 손님 화면은 이 응답을 기다리지 않는다. 여기서 실패해도 복사·카톡 열기는 그대로 진행된다.
 */

type D1Stmt = { bind(...v: unknown[]): D1Stmt; run(): Promise<unknown>; first<T = Record<string, unknown>>(): Promise<T | null> };
type D1 = { prepare(sql: string): D1Stmt };

const DEDUPE_WINDOW = "-30 minutes";
type Env = { DB?: D1 };
type Ctx = { request: Request; env: Env; waitUntil(p: Promise<unknown>): void };

const MAX = 2000;
const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function onRequestPost({ request, env, waitUntil }: Ctx): Promise<Response> {
  // 같은 사이트에서 온 요청만
  const origin = request.headers.get("origin");
  const url = new URL(request.url);
  if (origin && origin !== url.origin) return new Response(null, { status: 403 });

  let body: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > 20_000) return new Response(null, { status: 413 });
    body = JSON.parse(text);
  } catch {
    return new Response(null, { status: 400 });
  }

  // 스팸 방지 숨은 칸이 채워져 있으면 조용히 무시
  if (str(body.website)) return new Response(null, { status: 204 });

  const regionOther = str(body.regionOther, 60);
  const region = str(body.region, 30) === "그 외" ? regionOther || "그 외" : str(body.region, 30);
  const types = Array.isArray(body.types) ? body.types.filter((t): t is string => typeof t === "string").slice(0, 12) : [];
  const row = {
    business: str(body.business, 100),
    region,
    types: types.join(","),
    place: str(body.place, 40),
    existing: str(body.existing, 40),
    openDate: body.openUndecided ? "미정" : str(body.openDate, 20),
    size: str(body.size, 100),
    note: str(body.note, MAX),
    name: str(body.name, 40),
    phone: str(body.phone, 20),
    message: str(body.message, 4000),
    page: str(body.page, 100),
  };
  const digits = row.phone.replace(/\D/g, "");
  if (!row.business || !row.region || !row.types || !row.name || digits.length < 9 || digits.length > 11 || body.consent !== true) {
    return new Response(null, { status: 422 });
  }

  if (env.DB) {
    try {
      const recent = await env.DB.prepare(
        "SELECT id FROM inquiries WHERE phone_digits = ? AND created_at >= datetime('now', ?) ORDER BY id DESC LIMIT 1",
      )
        .bind(digits, DEDUPE_WINDOW)
        .first<{ id: number }>();
      const values = [row.business, row.region, row.types, row.place, row.existing, row.openDate, row.size, row.note, row.name, row.phone, digits, row.message, row.page];
      if (recent) {
        await env.DB.prepare(
          "UPDATE inquiries SET business=?, region=?, types=?, place=?, existing=?, open_date=?, size=?, note=?, name=?, phone=?, phone_digits=?, message=?, page=?, updated_at=datetime('now') WHERE id=?",
        )
          .bind(...values, recent.id)
          .run();
      } else {
        await env.DB.prepare(
          "INSERT INTO inquiries (business, region, types, place, existing, open_date, size, note, name, phone, phone_digits, message, page) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)",
        )
          .bind(...values)
          .run();
      }
      // 보관 기간(6개월)이 지난 문의 삭제
      waitUntil(env.DB.prepare("DELETE FROM inquiries WHERE created_at < datetime('now', '-6 months')").run());
    } catch (e) {
      console.error("inquiry save failed", e);
    }
  }

  return new Response(null, { status: 204 });
}

export const onRequest = () => new Response(null, { status: 405, headers: { Allow: "POST" } });

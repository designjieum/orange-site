/**
 * Cloudflare Pages 설정에서 연결하는 것들 (코드·저장소에 비밀값을 넣지 않는다)
 *   DB     D1 데이터베이스 (문의함 · 시공사례 글)
 *   MEDIA  R2 버킷 (관리자가 올린 사진)
 *   ACCESS_TEAM_DOMAIN  Cloudflare Access 팀 주소 (예: orangead.cloudflareaccess.com)
 *   ACCESS_AUD          Access 애플리케이션의 AUD 태그
 *   ADMIN_EMAILS        (선택) 관리자 이메일 목록, 쉼표로 구분
 *   DEV_ADMIN           로컬 개발에서만 "1" (.dev.vars) → localhost 에서 로그인 없이 관리자 화면 확인
 */
export type Env = {
  ASSETS: Fetcher;
  DB?: D1Database;
  MEDIA?: R2Bucket;
  ACCESS_TEAM_DOMAIN?: string;
  ACCESS_AUD?: string;
  ADMIN_EMAILS?: string;
  DEV_ADMIN?: string;
};
export type Ctx<P extends string = never> = EventContext<Env, P, Record<string, unknown>>;

export const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

/** 같은 사이트에서 온 변경 요청인지 (다른 사이트가 관리자 대신 요청을 보내는 것 차단) */
export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  return !origin || origin === new URL(request.url).origin;
}

import type { Env } from "./env";

/**
 * 관리자 확인: Cloudflare Access 가 로그인한 사람에게 붙여 주는 서명(JWT)을 직접 검증한다.
 * Access 설정이 빠지거나 잘못돼도 관리자 기능이 열리지 않게, 검증이 안 되면 항상 거절한다.
 */
type Jwk = JsonWebKey & { kid: string };
let certs: { keys: Jwk[]; at: number } | null = null;

const b64url = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(s.length / 4) * 4, "=")), (c) => c.charCodeAt(0));
const team = (env: Env) => (env.ACCESS_TEAM_DOMAIN ?? "").replace(/^https?:\/\//, "").replace(/\/+$/, "");

async function keys(env: Env, force = false) {
  if (!force && certs && Date.now() - certs.at < 60 * 60 * 1000) return certs.keys;
  const res = await fetch(`https://${team(env)}/cdn-cgi/access/certs`);
  if (!res.ok) throw new Error("access certs");
  certs = { keys: ((await res.json()) as { keys: Jwk[] }).keys, at: Date.now() };
  return certs.keys;
}

function token(request: Request) {
  const h = request.headers.get("cf-access-jwt-assertion");
  if (h) return h;
  const m = (request.headers.get("cookie") ?? "").match(/(?:^|;\s*)CF_Authorization=([^;]+)/);
  return m?.[1] ?? null;
}

export async function adminEmail(request: Request, env: Env): Promise<string | null> {
  const host = new URL(request.url).hostname;
  if (env.DEV_ADMIN === "1" && (host === "localhost" || host === "127.0.0.1")) return "local-dev";
  if (!team(env) || !env.ACCESS_AUD) return null;
  const jwt = token(request);
  if (!jwt) return null;
  const [h, p, s] = jwt.split(".");
  if (!h || !p || !s) return null;
  try {
    const header = JSON.parse(new TextDecoder().decode(b64url(h))) as { kid?: string; alg?: string };
    const payload = JSON.parse(new TextDecoder().decode(b64url(p))) as { aud?: string | string[]; exp?: number; iss?: string; email?: string };
    if (header.alg !== "RS256") return null;
    let jwk = (await keys(env)).find((k) => k.kid === header.kid);
    if (!jwk) jwk = (await keys(env, true)).find((k) => k.kid === header.kid);
    if (!jwk) return null;
    const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64url(s), new TextEncoder().encode(`${h}.${p}`));
    if (!ok) return null;
    const aud = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
    if (!aud.includes(env.ACCESS_AUD)) return null;
    if (!payload.exp || payload.exp * 1000 < Date.now()) return null;
    if (payload.iss !== `https://${team(env)}`) return null;
    const email = (payload.email ?? "").toLowerCase();
    const allow = (env.ADMIN_EMAILS ?? "").split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
    if (allow.length && !allow.includes(email)) return null;
    return email || "access";
  } catch (e) {
    console.error("access verify", e);
    return null;
  }
}

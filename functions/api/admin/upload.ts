import { json, sameOrigin, type Ctx } from "../../_lib/env";

/**
 * POST /api/admin/upload?w=1600&h=1200  본문 = WebP 사진 (관리자 화면이 긴 변 2000px 이하로 줄여서 보냄)
 * → { src: "/media/works/2026/....webp", width, height }
 */
const MAX_BYTES = 6 * 1024 * 1024;

export const onRequestPost = async ({ request, env }: Ctx) => {
  if (!sameOrigin(request)) return json({ error: "forbidden" }, 403);
  if (!env.MEDIA) return json({ error: "R2(MEDIA) 연결이 필요해요." }, 503);
  const u = new URL(request.url);
  const width = Math.round(Number(u.searchParams.get("w")));
  const height = Math.round(Number(u.searchParams.get("h")));
  if (!(width > 0 && height > 0 && width <= 2000 && height <= 2000)) return json({ error: "사진 크기는 긴 변 2000px 이하만 올릴 수 있어요." }, 422);

  const buf = await request.arrayBuffer();
  if (buf.byteLength > MAX_BYTES) return json({ error: "사진 파일이 너무 커요." }, 413);
  const head = new Uint8Array(buf.slice(0, 12));
  const isWebp = String.fromCharCode(...head.slice(0, 4)) === "RIFF" && String.fromCharCode(...head.slice(8, 12)) === "WEBP";
  if (!isWebp) return json({ error: "WebP 사진만 올릴 수 있어요." }, 415);

  const key = `works/${new Date().getFullYear()}/${crypto.randomUUID()}.webp`;
  await env.MEDIA.put(key, buf, { httpMetadata: { contentType: "image/webp", cacheControl: "public, max-age=31536000, immutable" } });
  return json({ src: `/media/${key}`, width, height }, 201);
};

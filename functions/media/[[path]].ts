import type { Ctx } from "../_lib/env";

/** 관리자가 올린 사진 (R2) */
export const onRequestGet = async ({ request, env, params }: Ctx<"path">) => {
  const key = (Array.isArray(params.path) ? params.path : [params.path]).join("/");
  if (!env.MEDIA || !/^works\/[\w/-]+\.webp$/.test(key)) return new Response("Not found", { status: 404 });
  const obj = await env.MEDIA.get(key, { onlyIf: request.headers });
  if (!obj) return new Response("Not found", { status: 404 });
  const headers = new Headers();
  obj.writeHttpMetadata(headers);
  headers.set("etag", obj.httpEtag);
  headers.set("content-type", "image/webp");
  headers.set("cache-control", "public, max-age=31536000, immutable"); // 파일 이름이 매번 새로 생겨서 오래 저장해도 된다
  if (!("body" in obj) || !obj.body) return new Response(null, { status: 304, headers });
  return new Response(obj.body, { headers });
};

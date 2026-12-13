import { regions, seedWorks, workDetail, workTypes, type RegionKey, type Work, type WorkImage, type WorkTypeKey } from "../../lib/content";
import type { Env } from "./env";

export type PostRow = {
  id: number;
  created_at: string;
  updated_at: string;
  work_date: string | null;
  region: string | null;
  place: string;
  business: string;
  work: string;
  types: string;
  body: string;
  photos: string;
  pinned: number;
  published: number;
};

const parse = <T>(s: string, fallback: T): T => {
  try {
    return JSON.parse(s) as T;
  } catch {
    return fallback;
  }
};

export function rowToWork(r: PostRow): Work {
  const photos = parse<WorkImage[]>(r.photos, []);
  return {
    id: String(r.id),
    regionKey: (r.region as RegionKey) || null,
    place: r.place,
    business: r.business,
    work: r.work,
    types: parse<WorkTypeKey[]>(r.types, ["etc"]),
    pinned: !!r.pinned,
    image: photos[0] ?? { src: "", alt: "", width: 900, height: 1200 },
    photos,
    date: r.work_date ?? undefined,
    body: r.body || undefined,
  };
}

export const ORDER = "ORDER BY COALESCE(work_date, substr(created_at, 1, 10)) DESC, created_at DESC, id DESC";

/** 공개된 사례 (최신순). D1이 아직 연결되지 않았으면 null → 빌드 때 HTML(처음 사례)을 그대로 보여준다 */
export async function listWorks(env: Env): Promise<Work[] | null> {
  if (!env.DB) return null;
  try {
    const { results } = await env.DB.prepare(`SELECT * FROM posts WHERE published = 1 ${ORDER}`).all<PostRow>();
    return results.map(rowToWork);
  } catch (e) {
    console.error("posts list", e);
    return null;
  }
}

/** 처음 사례 (D1 없을 때 상세 페이지 대신 보여줌) */
export const fallbackWorks = seedWorks;

/* ---------- 관리자 글 검사 ---------- */
export type PostInput = {
  region: RegionKey | null;
  place: string;
  business: string;
  work: string;
  types: WorkTypeKey[];
  photos: WorkImage[];
  work_date: string | null;
  body: string;
  pinned: boolean;
  published: boolean;
};

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export function parsePost(b: Record<string, unknown>): { ok: true; value: PostInput } | { ok: false; error: string } {
  const region = b.region == null || b.region === "" ? null : str(b.region, 20);
  if (region !== null && !regions.some((r) => r.key === region)) return { ok: false, error: "지역을 다시 골라 주세요." };
  const place = str(b.place, 40);
  const business = str(b.business, 30);
  const work = str(b.work, 40);
  if (!place) return { ok: false, error: "장소 표기를 적어 주세요." };
  if (!business) return { ok: false, error: "업종을 적어 주세요." };
  if (!work) return { ok: false, error: "작업 내용을 적어 주세요." };
  const types = Array.isArray(b.types) ? [...new Set(b.types.filter((t): t is WorkTypeKey => workTypes.some((x) => x.key === t)))] : [];
  if (types.length === 0) return { ok: false, error: "종류를 하나 이상 골라 주세요." };
  const raw = Array.isArray(b.photos) ? b.photos.slice(0, 12) : [];
  const meta = { place, business, work };
  const photos: WorkImage[] = [];
  for (const [i, p] of raw.entries()) {
    const o = p as Record<string, unknown>;
    const src = str(o?.src, 200);
    if (!/^\/(media\/works\/[\w/-]+\.webp|images\/works\/[\w-]+\.webp)$/.test(src)) return { ok: false, error: "사진 주소가 올바르지 않아요." };
    const width = Math.round(Number(o.width)) || 0;
    const height = Math.round(Number(o.height)) || 0;
    if (width < 1 || height < 1 || width > 4000 || height > 4000) return { ok: false, error: "사진 크기 정보가 올바르지 않아요." };
    photos.push({ src, width, height, alt: workDetail.photoAlt(meta) + (i > 0 ? ` 사진 ${i + 1}` : "") });
  }
  if (photos.length === 0) return { ok: false, error: "사진을 한 장 이상 올려 주세요." };
  const date = str(b.work_date, 10);
  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) return { ok: false, error: "시공일 형식이 올바르지 않아요." };
  return {
    ok: true,
    value: {
      region: region as RegionKey | null,
      place,
      business,
      work,
      types,
      photos,
      work_date: date || null,
      body: str(b.body, 2000),
      pinned: b.pinned === true,
      published: b.published !== false,
    },
  };
}

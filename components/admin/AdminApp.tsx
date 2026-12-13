"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ExternalLink, ImagePlus, Phone, Pin, Plus, X } from "lucide-react";
import { adminPage as ap, regions, workTypes, type WorkImage, type WorkTypeKey } from "@/lib/content";

const hover = "duration-(--duration-hover) ease-(--ease-snap)";
const btn = `inline-flex min-h-11 items-center justify-center gap-2 rounded-sm px-4 text-[0.9375rem] font-semibold whitespace-nowrap transition-colors ${hover}`;
const btnInk = `${btn} bg-ink text-paper hover:bg-ink/85 disabled:opacity-50`;
const btnLine = `${btn} border border-ink/25 text-ink hover:border-ink/60`;
const chip = (on: boolean) =>
  `inline-flex min-h-11 items-center justify-center rounded-xs border px-3 text-[0.9375rem] font-medium whitespace-nowrap transition-colors ${hover} ${
    on ? "border-ink bg-ink text-paper" : "border-ink/25 bg-paper text-ink hover:border-ink/50"
  }`;

/* ---------- 서버 요청 ---------- */
async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, { ...init, headers: { "content-type": "application/json", ...init?.headers } });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) throw new Error(data.error || `${res.status}`);
  return data;
}

type Post = {
  id: number;
  created_at: string;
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
type Inquiry = Record<string, string | number | null> & { id: number; status: "new" | "contacted" | "done"; created_at: string; updated_at: string | null };

const parse = <T,>(s: string, d: T): T => {
  try {
    return JSON.parse(s) as T;
  } catch {
    return d;
  }
};
const typeName = (k: string) => workTypes.find((t) => t.key === k)?.name ?? k;
const when = (s: string | null) => (s ? s.replace("T", " ").slice(0, 16).replace(/-/g, ".") : "");

/* ---------- 전체 틀 ---------- */
export function AdminApp() {
  const [tab, setTab] = useState<"posts" | "inbox">("posts");
  const [newCount, setNewCount] = useState(0);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("tab") === "inbox") setTab("inbox");
    api<{ counts: Record<string, number> }>("/api/admin/inquiries?status=new")
      .then((d) => setNewCount(d.counts.new ?? 0))
      .catch(() => {});
  }, []);

  const tabs = [
    { key: "posts" as const, label: ap.tabs.posts },
    { key: "inbox" as const, label: ap.tabs.inbox, badge: newCount },
  ];

  return (
    <section className="pt-8 pb-24 md:pt-12">
      <div className="container-x">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h1 className="text-[clamp(1.9375rem,1.2rem+2.6vw,3.0625rem)] leading-[1.25] font-extrabold tracking-[-0.025em] text-ink">{ap.title}</h1>
          {newCount > 0 && (
            <button type="button" onClick={() => setTab("inbox")} className={`${btn} self-start bg-amber text-ink hover:bg-amber/85 md:self-auto`}>
              {ap.newCount(newCount)}
            </button>
          )}
        </div>
        <div role="tablist" aria-label={ap.title} className="mt-8 grid grid-cols-2 border-b border-ink/20 md:inline-grid md:grid-cols-[repeat(2,10rem)]">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={tab === t.key}
              onClick={() => setTab(t.key)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowLeft") setTab(tab === "posts" ? "inbox" : "posts");
              }}
              className={`relative flex min-h-12 items-center justify-center gap-2 text-body font-semibold transition-colors ${hover} ${
                tab === t.key ? "text-ink" : "text-ink/55 hover:text-ink"
              }`}
            >
              {t.label}
              {!!t.badge && <span className="grid min-w-6 place-items-center rounded-xs bg-amber px-1.5 font-mono text-label leading-6 text-ink tabular-nums">{t.badge}</span>}
              <span aria-hidden className={`absolute inset-x-0 -bottom-px h-0.5 bg-teal-deep transition-transform ${hover} ${tab === t.key ? "scale-x-100" : "scale-x-0"}`} />
            </button>
          ))}
        </div>
        <div className="mt-8">{tab === "posts" ? <Posts /> : <Inbox onCount={setNewCount} />}</div>
      </div>
    </section>
  );
}

function LoadError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex flex-col items-start gap-4 border border-ink/20 p-6">
      <p className="text-body text-ink/80">{ap.loadError}</p>
      <button type="button" onClick={onRetry} className={btnLine}>
        {ap.retry}
      </button>
    </div>
  );
}

/* ---------- 시공사례 목록 ---------- */
function Posts() {
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [error, setError] = useState(false);
  const [editing, setEditing] = useState<Post | "new" | null>(null);
  const [confirmId, setConfirmId] = useState<number | null>(null);
  const [notice, setNotice] = useState("");

  const load = useCallback(() => {
    setError(false);
    api<{ posts: Post[] }>("/api/admin/posts")
      .then((d) => setPosts(d.posts))
      .catch(() => setError(true));
  }, []);
  useEffect(load, [load]);

  const patch = async (p: Post, body: { pinned?: boolean; published?: boolean }) => {
    await api(`/api/admin/posts/${p.id}`, { method: "PUT", body: JSON.stringify(body) });
    load();
  };
  const remove = async (p: Post) => {
    await api(`/api/admin/posts/${p.id}`, { method: "DELETE" });
    setConfirmId(null);
    load();
  };

  if (editing) {
    return (
      <PostEditor
        post={editing === "new" ? null : editing}
        onClose={(saved) => {
          setEditing(null);
          if (saved) {
            setNotice(ap.editor.saved);
            load();
          }
        }}
      />
    );
  }
  if (error) return <LoadError onRetry={load} />;
  if (!posts) return <p className="font-mono text-label text-ink/60">…</p>;

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-label text-ink/60 tabular-nums">{ap.posts.count(posts.length)}</p>
        <button type="button" onClick={() => setEditing("new")} className={`${btnInk} w-full sm:w-auto`}>
          <Plus aria-hidden className="size-4" strokeWidth={2} />
          {ap.posts.add}
        </button>
      </div>
      {notice && (
        <p role="status" className="mt-4 border-l-2 border-teal-deep bg-teal/8 px-4 py-3 text-body text-ink">
          {notice}
        </p>
      )}
      {posts.length === 0 ? (
        <p className="mt-6 border border-ink/20 p-6 text-body text-ink/75">{ap.posts.empty}</p>
      ) : (
        <ul className="mt-6 border-t border-ink/20">
          {posts.map((p) => {
            const cover = parse<WorkImage[]>(p.photos, [])[0];
            const types = parse<string[]>(p.types, []);
            return (
              <li key={p.id} className="grid grid-cols-[4.5rem_1fr] gap-4 border-b border-ink/15 py-4 md:grid-cols-[5rem_1fr_auto] md:items-center">
                <div className="aspect-[3/4] overflow-hidden bg-ink/5">
                  {cover && <img src={cover.src} alt="" width={cover.width} height={cover.height} loading="lazy" className="size-full object-cover" />}
                </div>
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-2 font-mono text-label text-ink/55 tabular-nums">
                    <span>#{p.id}</span>
                    <span>{p.work_date ?? when(p.created_at).slice(0, 10)}</span>
                    {!!p.pinned && <span className="rounded-xs bg-teal-deep px-1.5 py-0.5 font-sans font-semibold text-paper">{ap.posts.pinned}</span>}
                    {!p.published && <span className="rounded-xs border border-ink/30 px-1.5 py-0.5 font-sans font-semibold text-ink/70">{ap.posts.hidden}</span>}
                  </p>
                  <p className="mt-1.5 text-body leading-[1.4] font-semibold break-keep text-ink">
                    {p.place} {p.business} {p.work}
                  </p>
                  <p className="mt-1 text-[0.875rem] text-ink/65">{types.map(typeName).join(" · ")}</p>
                </div>
                <div className="col-span-2 flex flex-wrap gap-2 md:col-span-1 md:justify-end">
                  {confirmId === p.id ? (
                    <>
                      <span className="flex min-h-11 items-center text-[0.875rem] text-ink">{ap.posts.confirmRemove}</span>
                      <button type="button" onClick={() => remove(p)} className={btnInk}>
                        {ap.posts.remove}
                      </button>
                      <button type="button" onClick={() => setConfirmId(null)} className={btnLine}>
                        {ap.editor.cancel}
                      </button>
                    </>
                  ) : (
                    <>
                      <button type="button" aria-pressed={!!p.pinned} onClick={() => patch(p, { pinned: !p.pinned })} className={chip(!!p.pinned)}>
                        <Pin aria-hidden className="mr-1.5 size-4" strokeWidth={2} />
                        {ap.posts.pinned}
                      </button>
                      <button type="button" onClick={() => setEditing(p)} className={btnLine}>
                        {ap.posts.edit}
                      </button>
                      <a href={`/works/${p.id}`} target="_blank" rel="noopener" className={btnLine} aria-label={`${ap.posts.view} (#${p.id})`}>
                        <ExternalLink aria-hidden className="size-4" strokeWidth={2} />
                      </a>
                      <button type="button" onClick={() => setConfirmId(p.id)} className={`${btnLine} text-ink/70`}>
                        {ap.posts.remove}
                      </button>
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/* ---------- 사진 줄이기 (긴 변 2000px 이하 WebP) ---------- */
async function toWebp(file: File) {
  const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
  const width = Math.round(bmp.width * scale);
  const height = Math.round(bmp.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d")!.drawImage(bmp, 0, 0, width, height);
  bmp.close();
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/webp", 0.82));
  if (!blob || blob.type !== "image/webp") throw new Error("이 브라우저는 WebP 변환을 지원하지 않아요. 크롬이나 최신 사파리에서 올려 주세요.");
  return { blob, width, height };
}

/* ---------- 글쓰기 · 고치기 ---------- */
type Draft = {
  region: string | null;
  place: string;
  business: string;
  work: string;
  types: WorkTypeKey[];
  photos: Omit<WorkImage, "alt">[];
  work_date: string;
  body: string;
  pinned: boolean;
  published: boolean;
};

function PostEditor({ post, onClose }: { post: Post | null; onClose: (saved: boolean) => void }) {
  const id = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const [d, setD] = useState<Draft>(() =>
    post
      ? {
          region: post.region,
          place: post.place,
          business: post.business,
          work: post.work,
          types: parse<WorkTypeKey[]>(post.types, []),
          photos: parse<WorkImage[]>(post.photos, []).map(({ src, width, height }) => ({ src, width, height })),
          work_date: post.work_date ?? "",
          body: post.body,
          pinned: !!post.pinned,
          published: !!post.published,
        }
      : { region: "yangju", place: "양주", business: "", work: "", types: [], photos: [], work_date: "", body: "", pinned: false, published: true },
  );
  const [upload, setUpload] = useState<{ done: number; total: number } | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setD((x) => ({ ...x, [k]: v }));

  const regionLabel = (k: string | null) => (k ? (regions.find((r) => r.key === k)?.name ?? "") : "");
  const pickRegion = (k: string | null) =>
    setD((x) => ({ ...x, region: k, place: !x.place || x.place === regionLabel(x.region) ? regionLabel(k) : x.place }));

  const addFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    setError("");
    const list = [...files].slice(0, 12 - d.photos.length);
    setUpload({ done: 0, total: list.length });
    for (const [i, f] of list.entries()) {
      try {
        const { blob, width, height } = await toWebp(f);
        const res = await fetch(`/api/admin/upload?w=${width}&h=${height}`, { method: "POST", body: blob, headers: { "content-type": "image/webp" } });
        const data = (await res.json()) as { src?: string; error?: string };
        if (!res.ok || !data.src) throw new Error(data.error || `${res.status}`);
        setD((x) => ({ ...x, photos: [...x.photos, { src: data.src!, width, height }] }));
      } catch (e) {
        setError(`${f.name}: ${(e as Error).message}`);
      }
      setUpload({ done: i + 1, total: list.length });
    }
    setUpload(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const save = async () => {
    setError("");
    setSaving(true);
    try {
      const body = JSON.stringify(d);
      if (post) await api(`/api/admin/posts/${post.id}`, { method: "PUT", body });
      else await api("/api/admin/posts", { method: "POST", body });
      onClose(true);
    } catch (e) {
      setError((e as Error).message);
      setSaving(false);
    }
  };

  const label = "text-label font-bold tracking-[0.04em] text-teal-deep";
  const input = `mt-2 block min-h-12 w-full rounded-xs border border-ink/30 bg-paper px-4 text-body text-ink transition-colors ${hover} placeholder:text-ink/40 hover:border-ink/60 focus:border-ink`;
  const hint = "mt-2 text-[0.875rem] leading-[1.5] text-ink/60";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save();
      }}
      className="grid gap-10 lg:grid-cols-12"
    >
      <div className="grid gap-8 lg:col-span-8">
        <h2 className="text-h4 font-extrabold tracking-[-0.02em] text-ink">{post ? ap.editor.editTitle : ap.editor.newTitle}</h2>

        {/* 사진 */}
        <fieldset>
          <legend className={label}>{ap.editor.photos}</legend>
          <p className={hint}>{ap.editor.photosHint}</p>
          <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
            {d.photos.map((p, i) => (
              <li key={p.src} className="relative">
                <div className={`aspect-[3/4] overflow-hidden bg-ink/5 ${i === 0 ? "outline-2 outline-offset-2 outline-teal-deep" : ""}`}>
                  <img src={p.src} alt="" className="size-full object-cover" />
                </div>
                <div className="mt-1.5 flex gap-1">
                  {i > 0 && (
                    <button
                      type="button"
                      onClick={() => set("photos", [p, ...d.photos.filter((x) => x !== p)])}
                      className={`${chip(false)} min-h-9 flex-1 px-1 text-[0.8125rem]`}
                    >
                      {ap.editor.makeCover}
                    </button>
                  )}
                  <button
                    type="button"
                    aria-label={`${ap.editor.removePhoto} ${i + 1}`}
                    onClick={() => set("photos", d.photos.filter((x) => x !== p))}
                    className={`${chip(false)} min-h-9 px-2`}
                  >
                    <X aria-hidden className="size-4" strokeWidth={2} />
                  </button>
                </div>
              </li>
            ))}
            {d.photos.length < 12 && (
              <li>
                <label
                  htmlFor={`${id}-files`}
                  className={`flex aspect-[3/4] cursor-pointer flex-col items-center justify-center gap-2 border border-dashed border-ink/35 text-[0.875rem] font-semibold text-ink/70 transition-colors ${hover} hover:border-ink hover:text-ink has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-teal-deep`}
                >
                  <ImagePlus aria-hidden className="size-6" strokeWidth={1.75} />
                  {ap.editor.addPhotos}
                  <input id={`${id}-files`} ref={fileRef} type="file" accept="image/*" multiple className="sr-only" onChange={(e) => addFiles(e.target.files)} />
                </label>
              </li>
            )}
          </ul>
          {upload && (
            <p role="status" className="mt-3 font-mono text-label text-ink/70 tabular-nums">
              {ap.editor.uploading(upload.done, upload.total)}
            </p>
          )}
        </fieldset>

        {/* 지역 */}
        <fieldset>
          <legend className={label}>{ap.editor.region}</legend>
          <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {[...regions.map((r) => ({ key: r.key as string | null, name: r.name })), { key: null, name: ap.editor.otherRegion }].map((r) => (
              <button key={r.key ?? "other"} type="button" aria-pressed={d.region === r.key} onClick={() => pickRegion(r.key)} className={chip(d.region === r.key)}>
                {r.name}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-6 md:grid-cols-3">
          {(
            [
              ["place", ap.editor.place, ap.editor.placeHint],
              ["business", ap.editor.business, ap.editor.businessHint],
              ["work", ap.editor.work, ap.editor.workHint],
            ] as const
          ).map(([k, l, h]) => (
            <div key={k}>
              <label htmlFor={`${id}-${k}`} className={label}>
                {l}
              </label>
              <input id={`${id}-${k}`} value={d[k]} onChange={(e) => set(k, e.target.value)} required maxLength={40} className={input} />
              <p className={hint}>{h}</p>
            </div>
          ))}
        </div>

        {/* 종류 */}
        <fieldset>
          <legend className={label}>{ap.editor.types}</legend>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {workTypes.map((t) => {
              const on = d.types.includes(t.key);
              return (
                <button
                  key={t.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => set("types", on ? d.types.filter((x) => x !== t.key) : [...d.types, t.key])}
                  className={`${chip(on)} px-2`}
                >
                  {t.name}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <label htmlFor={`${id}-date`} className={label}>
              {ap.editor.date}
            </label>
            <input id={`${id}-date`} type="date" value={d.work_date} onChange={(e) => set("work_date", e.target.value)} className={input} />
          </div>
          <div className="md:col-span-2">
            <label htmlFor={`${id}-body`} className={label}>
              {ap.editor.body}
            </label>
            <textarea
              id={`${id}-body`}
              value={d.body}
              onChange={(e) => set("body", e.target.value)}
              rows={4}
              maxLength={2000}
              className={`${input} py-3 leading-[1.6]`}
            />
            <p className={hint}>{ap.editor.bodyHint}</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
          {(
            [
              ["pinned", ap.editor.pinned],
              ["published", ap.editor.published],
            ] as const
          ).map(([k, l]) => (
            <label key={k} className="flex min-h-11 cursor-pointer items-center gap-3 text-body text-ink">
              <input type="checkbox" checked={d[k]} onChange={(e) => set(k, e.target.checked)} className="size-5 accent-teal-deep" />
              {l}
            </label>
          ))}
        </div>

        {error && (
          <p role="alert" className="border-l-2 border-ink bg-ink/5 px-4 py-3 text-body text-ink">
            {error}
          </p>
        )}
        <div className="flex flex-col gap-2 sm:flex-row">
          <button type="submit" disabled={saving || !!upload} className={`${btnInk} w-full sm:w-auto sm:min-w-40`}>
            {saving ? ap.editor.saving : ap.editor.save}
          </button>
          <button type="button" onClick={() => onClose(false)} className={`${btnLine} w-full sm:w-auto`}>
            {ap.editor.cancel}
          </button>
        </div>
      </div>

      {/* 카드 미리보기 */}
      <aside className="hidden lg:col-span-4 lg:block">
        <div className="lg:sticky lg:top-[calc(var(--spacing-header)+32px)]">
          <p className={label}>{ap.editor.preview}</p>
          <div className="mt-4 max-w-64">
            <div className="aspect-[3/4] overflow-hidden bg-ink/5">{d.photos[0] && <img src={d.photos[0].src} alt="" className="size-full object-cover saturate-[0.92]" />}</div>
            <p className="mt-3 text-label leading-[1.4] font-semibold tracking-[0.02em] text-teal-deep">
              {d.place || "—"} · {d.types.map(typeName).join(" · ") || "—"}
            </p>
            <p className="mt-2 text-body leading-[1.4] font-semibold break-keep text-ink">
              {d.business || "업종"} {d.work || "작업"}
            </p>
          </div>
        </div>
      </aside>
    </form>
  );
}

/* ---------- 문의함 ---------- */
function Inbox({ onCount }: { onCount: (n: number) => void }) {
  const [filter, setFilter] = useState<"all" | Inquiry["status"]>("new");
  const [data, setData] = useState<{ inquiries: Inquiry[]; counts: Record<string, number> } | null>(null);
  const [error, setError] = useState(false);
  const [confirmId, setConfirmId] = useState<number | null>(null);

  const load = useCallback(() => {
    setError(false);
    api<{ inquiries: Inquiry[]; counts: Record<string, number> }>(`/api/admin/inquiries${filter === "all" ? "" : `?status=${filter}`}`)
      .then((d) => {
        setData(d);
        onCount(d.counts.new ?? 0);
      })
      .catch(() => setError(true));
  }, [filter, onCount]);
  useEffect(load, [load]);

  const setStatus = async (q: Inquiry, status: Inquiry["status"]) => {
    await api(`/api/admin/inquiries/${q.id}`, { method: "PATCH", body: JSON.stringify({ status }) });
    load();
  };
  const remove = async (q: Inquiry) => {
    await api(`/api/admin/inquiries/${q.id}`, { method: "DELETE" });
    setConfirmId(null);
    load();
  };

  const total = data ? Object.values(data.counts).reduce((a, b) => a + b, 0) : 0;
  const filters = (["new", "contacted", "done", "all"] as const).map((k) => ({ key: k, label: ap.inbox.filters[k], n: k === "all" ? total : (data?.counts[k] ?? 0) }));

  return (
    <div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:inline-grid lg:grid-cols-[repeat(4,9rem)]">
        {filters.map((f) => (
          <button key={f.key} type="button" aria-pressed={filter === f.key} onClick={() => setFilter(f.key)} className={`${chip(filter === f.key)} gap-2`}>
            {f.label}
            <span className="font-mono text-label tabular-nums opacity-70">{f.n}</span>
          </button>
        ))}
      </div>
      <p className="mt-4 text-[0.875rem] text-ink/60">{ap.inbox.keep}</p>

      {error ? (
        <div className="mt-6">
          <LoadError onRetry={load} />
        </div>
      ) : !data ? (
        <p className="mt-6 font-mono text-label text-ink/60">…</p>
      ) : data.inquiries.length === 0 ? (
        <p className="mt-6 border border-ink/20 p-6 text-body text-ink/75">{ap.inbox.empty}</p>
      ) : (
        <ul className="mt-6 grid gap-4">
          {data.inquiries.map((q) => (
            <li key={q.id} className={`border p-5 md:p-6 ${q.status === "new" ? "border-ink bg-paper" : "border-ink/20 bg-ink/2"}`}>
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="font-mono text-label text-ink/55 tabular-nums">
                    #{q.id} · {when(q.created_at)}
                    {q.updated_at && ` (수정 ${when(q.updated_at)})`}
                  </p>
                  <p className="mt-2 text-lead leading-[1.4] font-bold break-keep text-ink">
                    {String(q.name)} · {String(q.business)}
                  </p>
                  <a href={`tel:${String(q.phone_digits)}`} className={`mt-2 inline-flex min-h-11 items-center gap-2 font-mono text-body font-medium text-teal-deep underline underline-offset-4 transition-colors ${hover} hover:text-ink`}>
                    <Phone aria-hidden className="size-4" strokeWidth={2} />
                    {String(q.phone)}
                  </a>
                </div>
                <div role="group" aria-label="상태" className="grid grid-cols-3 gap-1 md:w-80">
                  {(["new", "contacted", "done"] as const).map((s) => (
                    <button key={s} type="button" aria-pressed={q.status === s} onClick={() => setStatus(q, s)} className={`${chip(q.status === s)} px-2`}>
                      {ap.inbox.status[s]}
                    </button>
                  ))}
                </div>
              </div>
              <dl className="mt-4 grid gap-x-6 gap-y-2 border-t border-ink/15 pt-4 text-[0.9375rem] sm:grid-cols-2">
                {Object.entries(ap.inbox.fields)
                  .filter(([k]) => q[k])
                  .map(([k, l]) => (
                    <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3">
                      <dt className="text-ink/55">{l}</dt>
                      <dd className="break-keep whitespace-pre-line text-ink">{String(q[k])}</dd>
                    </div>
                  ))}
              </dl>
              <details className="mt-4 group">
                <summary className={`inline-flex min-h-11 cursor-pointer items-center text-[0.9375rem] font-semibold text-teal-deep transition-colors ${hover} hover:text-ink`}>
                  {ap.inbox.showMessage}
                </summary>
                <pre className="mt-2 overflow-x-auto bg-ink/5 p-4 font-sans text-[0.9375rem] leading-[1.6] whitespace-pre-wrap text-ink">{String(q.message)}</pre>
              </details>
              <div className="mt-2 flex flex-wrap items-center justify-end gap-2">
                {confirmId === q.id ? (
                  <>
                    <span className="text-[0.875rem] text-ink">{ap.inbox.confirmRemove}</span>
                    <button type="button" onClick={() => remove(q)} className={btnInk}>
                      {ap.inbox.remove}
                    </button>
                    <button type="button" onClick={() => setConfirmId(null)} className={btnLine}>
                      {ap.editor.cancel}
                    </button>
                  </>
                ) : (
                  <button type="button" onClick={() => setConfirmId(q.id)} className={`${btn} text-ink/60 hover:text-ink`}>
                    {ap.inbox.remove}
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

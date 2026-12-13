import { regions, services, site, workTypes, type Work } from "./content";

/** 사이트맵 목록 (빌드용 app/sitemap.ts 와 Functions /sitemap.xml 이 함께 씀). 사례가 없는 지역·종류는 뺀다 */
export function sitemapEntries(works: Work[]) {
  const u = (p: string) => `${site.url}${p}`;
  const pages: { url: string; priority: number; lastModified?: string }[] = [
    { url: u("/"), priority: 1 },
    { url: u("/services"), priority: 0.8 },
    ...services.map((s) => ({ url: u(`/services/${s.key}`), priority: 0.8 })),
    { url: u("/works"), priority: 0.8 },
    ...regions.filter((r) => works.some((w) => w.regionKey === r.key)).map((r) => ({ url: u(`/works/${r.key}`), priority: 0.7 })),
    ...workTypes.filter((t) => works.some((w) => w.types.includes(t.key))).map((t) => ({ url: u(`/works/type/${t.key}`), priority: 0.6 })),
    ...works.map((w) => ({ url: u(`/works/${w.id}`), priority: 0.5, ...(w.date && { lastModified: w.date }) })),
    { url: u("/process"), priority: 0.6 },
    { url: u("/contact"), priority: 0.7 },
    { url: u("/faq"), priority: 0.6 },
    { url: u("/privacy"), priority: 0.2 },
  ];
  return pages;
}

export function sitemapXml(works: Work[]) {
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries(works)
    .map((p) => `  <url><loc>${esc(p.url)}</loc>${p.lastModified ? `<lastmod>${p.lastModified}</lastmod>` : ""}<priority>${p.priority}</priority></url>`)
    .join("\n")}\n</urlset>\n`;
}

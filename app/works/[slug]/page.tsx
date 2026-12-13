import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/CtaBand";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { DynamicHtml } from "@/components/DynamicHtml";
import { og } from "@/lib/og";
import {
  regionIntros,
  regionName,
  regionPage as rp,
  regions,
  seedWorks,
  workDetail as wd,
  workTitle,
  worksPage as wp,
  type RegionKey,
  type Work,
} from "@/lib/content";
import { DETAIL_TEMPLATE as TEMPLATE_SLUG, DETAIL_TOKENS as TOKENS, detailHtml, detailMeta, regionWorksHtml } from "@/lib/works-html";

const hover = "duration-(--duration-hover) ease-(--ease-snap)";

/* 한 주소 단계에서 지역 페이지(/works/yangju)와 사례 상세(/works/01)를 함께 처리한다 */
export const dynamicParams = false;
export function generateStaticParams() {
  return [...regions.map((r) => ({ slug: r.key })), ...seedWorks.map((w) => ({ slug: w.id })), { slug: TEMPLATE_SLUG }];
}

type Props = { params: Promise<{ slug: string }> };

function resolve(slug: string): { kind: "region"; key: RegionKey } | { kind: "work"; work: Work } | { kind: "template" } | null {
  if (slug === TEMPLATE_SLUG) return { kind: "template" };
  const region = regions.find((r) => r.key === slug);
  if (region) return { kind: "region", key: region.key };
  const work = seedWorks.find((w) => w.id === slug);
  return work ? { kind: "work", work } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = resolve((await params).slug);
  if (!r) return {};
  if (r.kind === "template") {
    const t = TOKENS;
    return {
      title: { absolute: t.title },
      description: t.desc,
      alternates: { canonical: `/works/${t.id}` },
      openGraph: og({ title: t.title, description: t.desc, url: `/works/${t.id}`, images: [`/${t.img}`] }),
    };
  }
  if (r.kind === "region") {
    const name = regionName(r.key);
    const items = seedWorks.filter((w) => w.regionKey === r.key);
    const title = rp.meta.title(name);
    const description = rp.meta.description(name, items.slice(0, 3).map(workTitle));
    return {
      title,
      description,
      alternates: { canonical: `/works/${r.key}` },
      openGraph: og({ title, description, url: `/works/${r.key}`, ...(items[0] && { images: [items[0].image.src] }) }),

    };
  }
  const w = r.work;
  const { title, description } = detailMeta(w);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/works/${w.id}` },
    openGraph: og({ title, description, url: `/works/${w.id}`, images: [w.image.src] }),
  };
}

export default async function WorksSlugPage({ params }: Props) {
  const r = resolve((await params).slug);
  if (!r) notFound();
  if (r.kind === "region") return <RegionView regionKey={r.key} />;
  return <WorkView w={r.kind === "work" ? r.work : null} />;
}

/* ---------- 지역 페이지 ---------- */
function RegionView({ regionKey }: { regionKey: RegionKey }) {
  const name = regionName(regionKey);
  const items = seedWorks.filter((w) => w.regionKey === regionKey);
  const otherRegions = regions.filter((x) => x.key !== regionKey);

  return (
    <>
      <section aria-labelledby="region-title" className="pt-8 pb-16 md:pt-12 md:pb-24">
        <div className="container-x">
          <Breadcrumb items={[{ label: wd.rootLabel, href: "/works" }, { label: name }]} />
          <header className="mt-4 max-w-[44rem] md:mt-8">
            <h1
              id="region-title"
              className="text-[clamp(1.9375rem,1.2rem+2.6vw,3.0625rem)] leading-[1.25] font-extrabold tracking-[-0.025em] text-balance break-keep text-ink"
            >
              {rp.title(name)}
            </h1>
            <p className="mt-4 text-body text-pretty break-keep text-ink/75 md:text-lead">{regionIntros[regionKey]}</p>
          </header>

          <DynamicHtml slot="region-works" className="mt-10 md:mt-12" html={regionWorksHtml(seedWorks, regionKey, {})} />

          <div className="mt-16 grid gap-8 md:mt-20 lg:grid-cols-12">
            <h2 className="text-[clamp(1.5625rem,1.1rem+1.6vw,2.4375rem)] leading-[1.3] font-extrabold tracking-[-0.025em] break-keep text-ink lg:col-span-4">
              {rp.faqTitle}
            </h2>
            <div className="lg:col-span-8">
              <FaqAccordion items={rp.faqs(name)} />
            </div>
          </div>

          <nav aria-labelledby="other-regions" className="mt-16 md:mt-20">
            <h2 id="other-regions" className="text-label font-bold tracking-[0.04em] text-teal-deep">
              {rp.otherRegions}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {otherRegions.map((x) => (
                <li key={x.key}>
                  <Link
                    href={`/works/${x.key}`}
                    className={`inline-flex min-h-11 items-center rounded-xs border border-ink/25 px-4 text-[0.9375rem] font-medium text-ink transition-colors ${hover} hover:border-teal-deep hover:text-teal-deep`}
                  >
                    {x.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
      <CtaBand
        title={rp.band.title(name)}
        text={rp.band.text}
        cta={{ label: rp.band.cta, href: `/contact?region=${regionKey}` }}
        image={items[0]?.image ?? seedWorks[0]?.image}
      />
    </>
  );
}

/* ---------- 사례 상세 (w 가 없으면 서버가 채울 빈 틀) ---------- */
function WorkView({ w }: { w: Work | null }) {
  return (
    <>
      <article aria-labelledby="work-title" className="pt-8 pb-16 md:pt-12 md:pb-24">
        <DynamicHtml slot="work-detail" className="container-x" html={w ? detailHtml(w, seedWorks) : ""} />
      </article>
      <CtaBand title={wp.band.title} text={wp.band.text} cta={wp.band.cta} image={seedWorks[0]?.image} />
    </>
  );
}

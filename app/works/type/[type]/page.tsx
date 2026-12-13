import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/sections/CtaBand";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { DynamicHtml } from "@/components/DynamicHtml";
import { typeWorksHtml } from "@/lib/works-html";
import { seedWorks, services, typePage as tp, workDetail as wd, workTitle, workTypes, type WorkTypeKey } from "@/lib/content";
import { og } from "@/lib/og";

const hover = "duration-(--duration-hover) ease-(--ease-snap)";

export const dynamicParams = false;
export function generateStaticParams() {
  return workTypes.map((t) => ({ type: t.key }));
}

type Props = { params: Promise<{ type: string }> };
const find = (k: string) => workTypes.find((t) => t.key === k);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = find((await params).type);
  if (!t) return {};
  const items = seedWorks.filter((w) => w.types.includes(t.key));
  const title = tp.meta.title(t.name);
  const description = tp.meta.description(t.name, items.slice(0, 3).map(workTitle));
  return {
    title,
    description,
    alternates: { canonical: `/works/type/${t.key}` },
    openGraph: og({ title, description, url: `/works/type/${t.key}`, ...(items[0] && { images: [items[0].image.src] }) }),
  };
}

export default async function WorkTypePage({ params }: Props) {
  const t = find((await params).type);
  if (!t) notFound();
  const key = t.key as WorkTypeKey;
  const items = seedWorks.filter((w) => w.types.includes(key));
  const service = services.find((s) => s.key === key);
  const others = workTypes.filter((x) => x.key !== key);

  return (
    <>
      <section aria-labelledby="type-title" className="pt-8 pb-16 md:pt-12 md:pb-24">
        <div className="container-x">
          <Breadcrumb items={[{ label: wd.rootLabel, href: "/works" }, { label: t.name }]} />
          <header className="mt-4 flex flex-col gap-4 md:mt-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-[44rem]">
              <h1
                id="type-title"
                className="text-[clamp(1.9375rem,1.2rem+2.6vw,3.0625rem)] leading-[1.25] font-extrabold tracking-[-0.025em] text-balance break-keep text-ink"
              >
                {tp.title(t.name)}
              </h1>
              <p className="mt-4 text-body text-pretty break-keep text-ink/75 md:text-lead">{service ? service.summary : tp.etcText}</p>
            </div>
            {service && (
              <Link
                href={`/services/${service.key}`}
                className={`group inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-sm text-body font-semibold text-teal-deep transition-colors md:self-auto ${hover} hover:text-ink`}
              >
                {tp.serviceLink(service.name)}
                <ArrowRight aria-hidden className={`size-4 transition-transform ${hover} group-hover:translate-x-1`} strokeWidth={2} />
              </Link>
            )}
          </header>

          <div className="mt-10 md:mt-12">
            <DynamicHtml slot="type-works" html={typeWorksHtml(seedWorks, key, {})} />
          </div>

          <nav aria-labelledby="other-types" className="mt-16 md:mt-20">
            <h2 id="other-types" className="text-label font-bold tracking-[0.04em] text-teal-deep">
              {tp.others}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {others.map((x) => (
                <li key={x.key}>
                  <Link
                    href={`/works/type/${x.key}`}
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
        title={tp.band.title(t.name)}
        text={tp.band.text}
        cta={{ label: tp.band.cta, href: service ? `/contact?type=${service.key}` : "/contact" }}
        image={items[0]?.image ?? seedWorks[0]?.image}
      />
    </>
  );
}

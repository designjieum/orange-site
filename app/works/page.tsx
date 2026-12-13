import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { DynamicHtml } from "@/components/DynamicHtml";
import { seedWorks, worksPage as wp } from "@/lib/content";
import { browserHtml } from "@/lib/works-html";
import { og } from "@/lib/og";

export const metadata: Metadata = {
  title: wp.meta.title,
  description: wp.meta.description,
  alternates: { canonical: "/works" },
  openGraph: og({ title: wp.meta.title, description: wp.meta.description, url: "/works" }),
};

export default function WorksPage() {
  return (
    <>
      <section aria-labelledby="works-page-title" className="pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="container-x">
          <header className="max-w-[44rem]">
            <h1
              id="works-page-title"
              className="text-[clamp(1.9375rem,1.2rem+2.6vw,3.0625rem)] leading-[1.25] font-extrabold tracking-[-0.025em] text-balance break-keep text-ink"
            >
              {wp.title}
            </h1>
            <p className="mt-4 text-body text-pretty break-keep text-ink/75 md:text-lead">{wp.description}</p>
          </header>
          <div className="mt-10 md:mt-12">
            <DynamicHtml slot="works" html={browserHtml(seedWorks, ["region", "type"], {}, "/works")} />
          </div>
        </div>
      </section>
      <CtaBand title={wp.band.title} text={wp.band.text} cta={wp.band.cta} image={seedWorks[0]?.image} />
    </>
  );
}

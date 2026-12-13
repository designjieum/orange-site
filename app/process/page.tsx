import type { Metadata } from "next";
import { Check } from "lucide-react";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { hasPublicFile } from "@/lib/assets";
import { processPage as pp, processSummary } from "@/lib/content";
import { og } from "@/lib/og";
import { JsonLd } from "@/components/JsonLd";
import { howToLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: pp.meta.title,
  description: pp.meta.description,
  alternates: { canonical: "/process" },
  openGraph: og({ title: pp.meta.title, description: pp.meta.description, url: "/process" }),
};

export default function ProcessPage() {
  const steps = processSummary.steps.map((s, i) => ({ ...s, ...pp.steps[i] }));
  const img = pp.draftImage;
  const ready = hasPublicFile(img.src);

  const draft = (
    <figure className="relative aspect-[4/3] overflow-hidden bg-ink/5">
      {ready ? (
        <img src={img.src} alt={img.alt} width={img.width} height={img.height} loading="lazy" decoding="async" className="size-full object-cover" />
      ) : (
        <div className="placeholder-hatch relative size-full">
          <p className="absolute top-4 left-4 max-w-[85%] text-label leading-[1.6] font-medium text-ink/60">
            {img.src.split("/").pop()} · {img.width}×{img.height} (4:3)
            <br />
            {img.alt}
          </p>
        </div>
      )}
    </figure>
  );

  return (
    <>
      <JsonLd data={howToLd(pp.title, pp.meta.description, steps)} />
      <section aria-labelledby="process-title" className="pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="container-x">
          <header className="max-w-[44rem]">
            <h1
              id="process-title"
              className="text-[clamp(1.9375rem,1.2rem+2.6vw,3.0625rem)] leading-[1.25] font-extrabold tracking-[-0.025em] text-balance break-keep text-ink"
            >
              {pp.title}
            </h1>
            <p className="mt-4 text-body text-pretty break-keep text-ink/75 md:text-lead">{pp.description}</p>
          </header>
          <div className="mt-12 md:mt-16">
            <ProcessSteps
              steps={steps}
              labels={{ owner: pp.ownerLabel, us: pp.usLabel, time: pp.timeLabel }}
              aside={{ index: 2, node: draft }}
            />
          </div>
        </div>
      </section>

      <CtaBand title={pp.prep.title} text={pp.prep.text} cta={pp.prep.cta} image={{ src: img.src }}>
        <ol className="mt-6 grid gap-3">
          {pp.prep.items.map((item, i) => (
            <li key={item} className="flex items-center gap-3 text-body leading-[1.5] break-keep text-paper">
              <span className="grid size-6 shrink-0 place-items-center rounded-full border border-teal text-teal">
                <Check aria-hidden className="size-3.5" strokeWidth={2.5} />
              </span>
              <span>
                <span className="sr-only">{i + 1}. </span>
                {item}
              </span>
            </li>
          ))}
        </ol>
      </CtaBand>
    </>
  );
}

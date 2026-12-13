import { hasPublicFile } from "@/lib/assets";
import { colorCheck } from "@/lib/content";
import { DrawLine } from "@/components/motion/DrawLine";
import { Parallax } from "@/components/motion/Parallax";

/** 메인 1-5 · 색상 샘플링 — 배경 이미지 위 오른쪽 패널 */
export function ColorCheck() {
  const { desktop, mobile, alt } = colorCheck.image;
  const ready = hasPublicFile(desktop.src) && hasPublicFile(mobile.src);

  return (
    <section aria-labelledby="color-title" className="relative lg:min-h-[44rem]">
      {/* 배경 이미지: 모바일은 위쪽 4:3, 1024px 이상은 섹션 전체 */}
      <Parallax className="relative aspect-[4/3] md:aspect-video lg:absolute lg:inset-0 lg:aspect-auto">
        {ready ? (
          <picture>
            <source media="(min-width: 768px)" srcSet={desktop.src} width={desktop.width} height={desktop.height} />
            <img
              src={mobile.src}
              width={mobile.width}
              height={mobile.height}
              alt={alt}
              loading="lazy"
              decoding="async"
              className="size-full object-cover object-left saturate-[0.92]"
            />
          </picture>
        ) : (
          <div className="placeholder-hatch relative size-full">
            <p className="absolute top-4 left-4 max-w-[70%] text-label leading-[1.6] font-medium text-paper/60 lg:top-6 lg:left-6">
              <span className="hidden md:inline">
                {desktop.src.split("/").pop()} · {desktop.width}×{desktop.height} (16:9) · 오른쪽 45%는 패널 자리
              </span>
              <span className="md:hidden">
                {mobile.src.split("/").pop()} · {mobile.width}×{mobile.height} (4:3)
              </span>
            </p>
          </div>
        )}
      </Parallax>

      {/* 패널 */}
      <div className="container-x relative lg:flex lg:min-h-[44rem] lg:items-center lg:justify-end lg:py-24">
        {/* 1024px 미만은 ink 패널(다음 섹션의 밝은 바탕과 구분), 이상은 사진 위 밝은 패널 */}
        <div className="on-ink relative -mt-10 bg-ink px-6 py-10 text-paper sm:px-10 md:-mt-16 md:py-12 lg:mt-0 lg:w-[30rem] lg:bg-paper/95 lg:px-12 lg:py-14 lg:text-ink">
          <span aria-hidden className="absolute top-0 left-0 h-full w-0.5 bg-teal" />
          <p className="text-label font-bold tracking-[0.04em] text-teal lg:text-teal-deep">{colorCheck.label}</p>
          <h2
            id="color-title"
            className="mt-4 text-[clamp(1.9375rem,1.3rem+2vw,2.4375rem)] leading-[1.25] font-extrabold tracking-[-0.025em] text-balance break-keep"
          >
            {colorCheck.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="mt-4 text-body text-pretty break-keep text-paper/80 lg:text-ink/80">{colorCheck.description}</p>

          <ol className="mt-8">
            {colorCheck.steps.map((step, i) => (
              <li key={step.no} className="py-4">
                <DrawLine className="mb-4 h-px w-full bg-paper/20 lg:bg-ink/15" delay={i * 0.12} />
                <div className="flex items-start gap-4">
                  {/* 번호를 설명 첫 줄 높이 가운데에 맞춤 */}
                  <span className="flex h-[1.7em] shrink-0 items-center text-body">
                    <span className="font-mono text-label leading-none font-medium tracking-[0.06em] text-teal tabular-nums lg:text-teal-deep">
                      {step.no}
                    </span>
                  </span>
                  <p className="text-body text-pretty break-keep">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

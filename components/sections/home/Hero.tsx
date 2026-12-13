import Link from "next/link";
import type { CSSProperties } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { hasPublicFile } from "@/lib/assets";
import { hero } from "@/lib/content";

/**
 * 메인 히어로 — 풀화면 이미지 + 좌측 하단 패널 + 이미지 속 간판 자리에 치수선.
 * 첫 진입 연출은 CSS 애니메이션(globals.css)으로 처리해 JS 로딩과 무관하게 동작한다.
 * CTA는 애니메이션 없이 처음부터 보인다.
 */
export function Hero() {
  const { desktop, mobile } = hero.image;
  const ready = hasPublicFile(desktop.src) && hasPublicFile(mobile.src);

  // 간판 자리 좌표 (모바일 m / 데스크톱 d) → CSS 변수로 넘김
  const vars = {
    "--m-ar": mobile.width / mobile.height,
    "--m-fx": mobile.focusX,
    "--m-fy": mobile.focusY,
    "--m-zx": mobile.sign.x,
    "--m-zy": mobile.sign.y,
    "--m-zw": mobile.sign.w,
    "--m-zh": mobile.sign.h,
    "--d-ar": desktop.width / desktop.height,
    "--d-fx": desktop.focusX,
    "--d-fy": desktop.focusY,
    "--d-zx": desktop.sign.x,
    "--d-zy": desktop.sign.y,
    "--d-zw": desktop.sign.w,
    "--d-zh": desktop.sign.h,
  } as CSSProperties;

  return (
    <section aria-labelledby="hero-title" className="hero on-ink relative bg-ink">
      {/* 이미지 영역 */}
      <div className="hero-media relative aspect-[4/3] overflow-hidden md:aspect-video lg:absolute lg:inset-0 lg:aspect-auto" style={vars}>
        {ready ? (
          <picture>
            <source media="(min-width: 768px)" srcSet={desktop.src} width={desktop.width} height={desktop.height} />
            <img
              src={mobile.src}
              width={mobile.width}
              height={mobile.height}
              alt={hero.image.alt}
              fetchPriority="high"
              decoding="async"
              className="enter-fade hero-img absolute inset-0 size-full object-cover saturate-[0.92]"
              style={{ "--dur": "500ms" } as CSSProperties}
            />
          </picture>
        ) : (
          <HeroPlaceholder />
        )}

        {/* 치수선: 이미지 속 간판 자리를 따라간다 */}
        <div className="hero-sign" aria-hidden>
          {!ready && (
            <div className="absolute inset-0 grid place-items-center border border-dashed border-paper/50 text-label font-semibold text-paper/70">
              간판 자리
            </div>
          )}
          {/* 가로 치수선 */}
          <div className="absolute inset-x-0 -top-6 h-3">
            <span className="draw-x absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-teal" style={{ "--d": "0.2s" } as CSSProperties} />
            <span className="enter-fade absolute top-0 left-0 h-3 w-0.5 bg-teal" style={{ "--d": "0.2s" } as CSSProperties} />
            <span className="enter-fade absolute top-0 right-0 h-3 w-0.5 bg-teal" style={{ "--d": "0.6s" } as CSSProperties} />
            <span
              className="enter-fade absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-teal px-2 py-1.5 font-mono text-label font-medium tracking-[0.06em] whitespace-nowrap text-ink tabular-nums"
              style={{ "--d": "0.6s" } as CSSProperties}
            >
              {hero.dimension.width}
            </span>
          </div>
          {/* 세로 치수선 (1024px 미만에서는 숨김) */}
          <div className="absolute inset-y-0 -left-6 hidden w-3 lg:block">
            <span className="draw-y absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-teal" style={{ "--d": "0.45s" } as CSSProperties} />
            <span className="enter-fade absolute top-0 left-0 h-0.5 w-3 bg-teal" style={{ "--d": "0.45s" } as CSSProperties} />
            <span className="enter-fade absolute bottom-0 left-0 h-0.5 w-3 bg-teal" style={{ "--d": "0.8s" } as CSSProperties} />
            <span
              className="enter-fade absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 bg-teal px-2 py-1.5 font-mono text-label font-medium tracking-[0.06em] whitespace-nowrap text-ink tabular-nums"
              style={{ "--d": "0.6s" } as CSSProperties}
            >
              {hero.dimension.height}
            </span>
          </div>
        </div>
      </div>

      {/* 텍스트 패널 */}
      <div className="hero-body container-x relative lg:flex lg:items-end">
        <div className="bg-ink py-10 md:py-12 lg:max-w-[44rem] lg:-ml-(--gutter) lg:bg-ink/95 lg:px-(--gutter) lg:pt-12 lg:pb-14">
          <p
            className="enter-fade text-label font-semibold tracking-[0.06em] text-teal"
            style={{ "--d": "0.6s" } as CSSProperties}
          >
            {hero.regionsLabel}
          </p>
          <h1
            id="hero-title"
            className="mt-5 text-[clamp(1.9375rem,1.1rem+2.7vw,3.0625rem)] leading-[1.25] font-extrabold tracking-[-0.025em] text-balance break-keep text-paper"
          >
            {hero.title.map((line, i) => (
              <span key={line} className="enter-rise block" style={{ "--d": `${0.3 + i * 0.1}s` } as CSSProperties}>
                {line}
              </span>
            ))}
          </h1>
          <p
            className="enter-fade mt-5 max-w-[30em] text-body text-pretty break-keep text-paper/80 md:text-lead"
            style={{ "--d": "0.6s" } as CSSProperties}
          >
            {hero.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
            <Link
              href={hero.primaryCta.href}
              className="inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-sm bg-amber px-7 text-body font-bold whitespace-nowrap text-ink transition-[transform,background-color] duration-(--duration-hover) ease-(--ease-snap) hover:bg-amber/85 active:translate-y-px md:w-auto"
            >
              <MessageCircle aria-hidden className="size-5" strokeWidth={2} />
              {hero.primaryCta.label}
            </Link>
            <a
              href={hero.phoneCta.href}
              className="group inline-flex min-h-11 items-center gap-2 self-start rounded-sm text-[0.9375rem] font-medium whitespace-nowrap text-paper/80 transition-colors duration-(--duration-hover) ease-(--ease-snap) hover:text-paper md:self-auto"
            >
              <Phone aria-hidden className="size-4 text-teal" strokeWidth={2} />
              {hero.phoneCta.label}
              <span className="font-semibold text-paper tabular-nums underline decoration-paper/30 underline-offset-4 transition-[text-decoration-color] duration-(--duration-hover) ease-(--ease-snap) group-hover:decoration-teal">
                {hero.phoneCta.value}
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 이미지가 들어오기 전 자리표시 (비율·파일명 안내) */
function HeroPlaceholder() {
  const { desktop, mobile } = hero.image;
  return (
    <div className="placeholder-hatch absolute inset-0">
      <p className="absolute right-4 bottom-4 max-w-[70%] text-right text-label leading-[1.6] font-medium text-paper/60 lg:top-6 lg:right-6 lg:bottom-auto">
        <span className="hidden md:inline">
          {desktop.src.split("/").pop()} · {desktop.width}×{desktop.height} (16:9)
        </span>
        <span className="md:hidden">
          {mobile.src.split("/").pop()} · {mobile.width}×{mobile.height} (4:3)
        </span>
      </p>
    </div>
  );
}

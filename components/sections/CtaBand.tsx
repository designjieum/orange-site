import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { hasPublicFile } from "@/lib/assets";

const hover = "duration-(--duration-hover) ease-(--ease-snap)";

/** 하위 페이지 마지막 CTA 띠 — 사진을 어둡게 깐 배경 위 문구 + 카톡 견적 버튼 */
export function CtaBand({
  title,
  text,
  cta,
  image,
  children,
}: {
  title: string;
  text: string;
  cta: { label: string; href: string };
  image?: { src: string; alt?: string };
  /** 문구 아래에 붙는 추가 내용 (예: 준비물 목록) */
  children?: React.ReactNode;
}) {
  const ready = image && hasPublicFile(image.src);
  return (
    <section aria-label={title} className="on-ink relative isolate overflow-hidden bg-ink">
      {ready ? (
        <img src={image.src} alt="" loading="lazy" decoding="async" className="absolute inset-0 -z-10 size-full object-cover opacity-30 saturate-[0.6]" />
      ) : (
        <div aria-hidden className="placeholder-hatch absolute inset-0 -z-10 opacity-40" />
      )}
      <div className="container-x py-16 md:py-24">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[36rem]">
            <h2 className="text-[clamp(1.5625rem,1.1rem+1.6vw,2.4375rem)] leading-[1.3] font-extrabold tracking-[-0.025em] text-balance break-keep text-paper">
              {title}
            </h2>
            <p className="mt-4 text-body text-pretty break-keep text-paper/80">{text}</p>
            {children}
          </div>
          <Link
            href={cta.href}
            className={`inline-flex h-14 w-full shrink-0 items-center justify-center gap-2.5 rounded-sm bg-amber px-7 text-body font-bold whitespace-nowrap text-ink transition-[transform,background-color] ${hover} hover:bg-amber/85 active:translate-y-px md:w-auto`}
          >
            <MessageCircle aria-hidden className="size-5" strokeWidth={2} />
            {cta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}

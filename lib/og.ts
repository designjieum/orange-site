import type { Metadata } from "next";
import { site } from "@/lib/content";

type OpenGraph = NonNullable<Metadata["openGraph"]>;

/** 사이트 기본 공유 이미지 (카카오톡 · SNS 미리보기) */
export const ogImage = {
  url: site.ogImage.src,
  width: 1200,
  height: 630,
  alt: site.ogImage.alt,
  type: "image/jpeg",
};

/**
 * 페이지별 openGraph.
 * Next.js는 페이지에서 openGraph를 지정하면 layout의 값을 통째로 덮어쓰므로,
 * 공통 값(사이트명 · 언어 · 기본 이미지)을 여기서 다시 채운다. 페이지 이미지가 있으면 그것을 우선한다.
 */
export function og({ images, ...rest }: OpenGraph): OpenGraph {
  return {
    type: "website",
    locale: "ko_KR",
    siteName: site.name,
    ...rest,
    images: images ?? [ogImage],
  };
}

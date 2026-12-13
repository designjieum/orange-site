import type { MetadataRoute } from "next";
import { seedWorks } from "@/lib/content";
import { sitemapEntries } from "@/lib/sitemap";

export const dynamic = "force-static";

/** 빌드 때 사이트맵 (배포 후에는 Functions 가 D1의 최신 글로 /sitemap.xml 을 다시 만든다) */
export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEntries(seedWorks);
}

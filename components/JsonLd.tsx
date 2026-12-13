import { ldJson } from "@/lib/structured-data";

/** 구조화 데이터 (검색엔진 · AI 검색용, 화면에 보이지 않음) */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(data) }} />;
}

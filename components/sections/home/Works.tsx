import { DynamicHtml } from "@/components/DynamicHtml";
import { seedWorks } from "@/lib/content";
import { homeWorksHtml } from "@/lib/works-html";
import { WorksTabsEnhancer } from "./WorksTabsEnhancer";

/** 메인 1-4 · 최근 시공사례 (실사만). 내용은 서버가 최신 글로 다시 채운다 */
export function Works() {
  return (
    <section aria-labelledby="works-title" className="on-ink bg-ink py-16 md:py-24 lg:py-32">
      <div className="container-x">
        <DynamicHtml slot="home-works" html={homeWorksHtml(seedWorks)} />
        <WorksTabsEnhancer />
      </div>
    </section>
  );
}

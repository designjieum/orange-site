import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/structured-data";

const hover = "duration-(--duration-hover) ease-(--ease-snap)";

/** 현재 위치 (마지막 항목은 현재 페이지) */
export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="현재 위치">
      <JsonLd data={breadcrumbLd(items)} />
      <ol className="flex flex-wrap items-center gap-1 text-[0.875rem] text-ink/65">
        {items.map((it, i) => (
          <li key={`${it.label}-${i}`} className="flex items-center gap-1">
            {i > 0 && <ChevronRight aria-hidden className="size-3.5" strokeWidth={2} />}
            {it.href ? (
              <Link href={it.href} className={`inline-flex min-h-11 items-center rounded-sm transition-colors ${hover} hover:text-teal-deep`}>
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-semibold break-keep text-ink">
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

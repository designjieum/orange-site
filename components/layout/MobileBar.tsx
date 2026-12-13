"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle, Phone } from "lucide-react";
import { mobileBar } from "@/lib/content";

/** 모바일(767px 이하) 하단 고정 CTA: 카톡 견적 + 전화 */
export function MobileBar() {
  // 문의하기 · 관리자 페이지에는 양식 버튼과 전화 링크가 이미 있어서 숨김
  const pathname = usePathname();
  const path = pathname?.replace(/\/$/, "");
  if (path === "/contact" || path?.startsWith("/admin")) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink/12 bg-paper pb-[env(safe-area-inset-bottom)] md:hidden">
      <div className="flex gap-2 px-4 py-2">
        <Link
          href={mobileBar.primary.href}
          className="flex h-12 flex-1 items-center justify-center gap-2 rounded-sm bg-amber text-body font-bold whitespace-nowrap text-ink transition-[transform,background-color] duration-(--duration-hover) ease-(--ease-snap) active:translate-y-px active:bg-amber/85"
        >
          <MessageCircle aria-hidden className="size-5" strokeWidth={2} />
          {mobileBar.primary.label}
        </Link>
        <a
          href={mobileBar.phone.href}
          aria-label={mobileBar.phone.label}
          className="on-ink grid size-12 shrink-0 place-items-center rounded-sm bg-ink text-paper transition-transform duration-(--duration-hover) ease-(--ease-snap) active:translate-y-px"
        >
          <Phone aria-hidden className="size-5" strokeWidth={2} />
        </a>
      </div>
    </div>
  );
}

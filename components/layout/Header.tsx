"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { nav, type NavItem } from "@/lib/content";

const allLabelFor = (href: string) =>
  href === "/services" ? nav.allLabel.services : nav.allLabel.works;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null); // 데스크톱 드롭다운
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  // 페이지가 바뀌면 메뉴 닫기
  useEffect(() => {
    setOpen(null);
    setMobileOpen(false);
  }, [pathname]);

  // 바깥 클릭 · Esc 로 닫기
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node))
        setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // 모바일 메뉴가 열려 있으면 뒤 페이지 스크롤 잠금
  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mobileOpen]);

  const hoverOpen = (label: string) => {
    window.clearTimeout(closeTimer.current);
    setOpen(label);
  };
  const hoverClose = () => {
    closeTimer.current = window.setTimeout(() => setOpen(null), 120);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-ink/12 bg-paper">
      <div className="container-x flex h-16 items-center justify-between gap-6 lg:h-header">
        <Link
          href="/"
          aria-label="오렌지애드컴퍼니 홈"
          className="shrink-0 rounded-sm"
        >
          <Logo />
        </Link>

        {/* 데스크톱 메뉴 */}
        <nav
          ref={navRef}
          aria-label="주요 메뉴"
          className="hidden items-center gap-2 lg:flex"
        >
          <ul className="flex items-center">
            {nav.items.map((item) =>
              item.groups ? (
                <DesktopDropdown
                  key={item.label}
                  item={item as Required<NavItem>}
                  isOpen={open === item.label}
                  active={pathname.startsWith(item.href)}
                  onToggle={(viaMouse) =>
                    // 마우스는 올리는 순간 이미 열렸으므로 클릭해도 닫지 않는다 (키보드·터치만 토글)
                    setOpen((v) =>
                      viaMouse
                        ? item.label
                        : v === item.label
                          ? null
                          : item.label,
                    )
                  }
                  onHoverOpen={() => hoverOpen(item.label)}
                  onHoverClose={hoverClose}
                />
              ) : (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className="flex h-11 items-center rounded-sm px-4 text-[0.9375rem] font-semibold text-ink/80 transition-colors duration-(--duration-hover) ease-(--ease-snap) hover:text-teal-deep aria-[current=page]:text-teal-deep"
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
          <Link
            href={nav.cta.href}
            className="ml-4 inline-flex h-11 items-center gap-2 rounded-sm bg-amber px-5 text-[0.9375rem] font-bold whitespace-nowrap text-ink transition-[transform,background-color] duration-(--duration-hover) ease-(--ease-snap) hover:bg-amber/85 active:translate-y-px"
          >
            <MessageCircle
              aria-hidden
              className="size-[18px]"
              strokeWidth={2}
            />
            {nav.cta.label}
          </Link>
        </nav>

        {/* 모바일 메뉴 버튼 */}
        <button
          type="button"
          className="-mr-2.5 grid size-11 place-items-center rounded-sm text-ink transition-colors duration-(--duration-hover) ease-(--ease-snap) hover:text-teal-deep lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? nav.menuClose : nav.menuOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? (
            <X aria-hidden className="size-6" strokeWidth={1.75} />
          ) : (
            <Menu aria-hidden className="size-6" strokeWidth={1.75} />
          )}
        </button>
      </div>

      <MobileMenu open={mobileOpen} pathname={pathname} />
    </header>
  );
}

function DesktopDropdown({
  item,
  isOpen,
  active,
  onToggle,
  onHoverOpen,
  onHoverClose,
}: {
  item: Required<NavItem>;
  isOpen: boolean;
  active: boolean;
  onToggle: (viaMouse: boolean) => void;
  onHoverOpen: () => void;
  onHoverClose: () => void;
}) {
  const panelId = useId();
  const lastPointer = useRef<string>("");
  return (
    <li
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && onHoverOpen()}
      onPointerLeave={(e) => e.pointerType === "mouse" && onHoverClose()}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onPointerDown={(e) => (lastPointer.current = e.pointerType)}
        onClick={(e) => {
          onToggle(e.detail > 0 && lastPointer.current === "mouse");
          lastPointer.current = "";
        }}
        className={`flex h-11 items-center gap-1 rounded-sm px-4 text-[0.9375rem] font-semibold transition-colors duration-(--duration-hover) ease-(--ease-snap) hover:text-teal-deep ${
          active || isOpen ? "text-teal-deep" : "text-ink/80"
        }`}
      >
        {item.label}
        <ChevronDown
          aria-hidden
          className={`size-4 transition-transform duration-(--duration-hover) ease-(--ease-snap) ${isOpen ? "rotate-180" : ""}`}
          strokeWidth={2}
        />
      </button>

      <div
        id={panelId}
        hidden={!isOpen}
        className="absolute top-full left-1/2 w-max -translate-x-1/2 pt-3"
      >
        <div className="border border-ink/15 bg-paper">
          <div className="flex gap-10 p-8">
            {item.groups.map((group) => (
              <div key={group.title} className="min-w-36">
                <p className="mb-4 border-b border-ink/12 pb-3 text-label font-bold tracking-[0.04em] text-teal-deep">
                  {group.title}
                </p>
                <ul
                  className={
                    group.links.length > 5 ? "grid grid-cols-2 gap-x-8" : ""
                  }
                >
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="block rounded-sm py-2 text-[0.9375rem] font-medium whitespace-nowrap text-ink/85 transition-colors duration-(--duration-hover) ease-(--ease-snap) hover:text-teal-deep"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link
            href={item.href}
            className="flex items-center justify-between border-t border-ink/12 bg-ink/4 px-8 py-4 text-[0.875rem] font-semibold text-teal-deep transition-colors duration-(--duration-hover) ease-(--ease-snap) hover:bg-ink/8"
          >
            {allLabelFor(item.href)}
            <ArrowRight aria-hidden className="size-4" strokeWidth={2} />
          </Link>
        </div>
      </div>
    </li>
  );
}

function MobileMenu({ open, pathname }: { open: boolean; pathname: string }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <div
      id="mobile-menu"
      hidden={!open}
      className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto border-t border-ink/12 bg-paper lg:hidden"
    >
      <nav aria-label="모바일 메뉴" className="container-x py-4">
        <ul>
          {nav.items.map((item) =>
            item.groups ? (
              <li key={item.label} className="border-b border-ink/12">
                <button
                  type="button"
                  aria-expanded={expanded === item.label}
                  onClick={() =>
                    setExpanded((v) => (v === item.label ? null : item.label))
                  }
                  className="flex min-h-14 w-full items-center justify-between text-lead font-bold text-ink"
                >
                  {item.label}
                  <ChevronDown
                    aria-hidden
                    className={`size-5 transition-transform duration-(--duration-hover) ease-(--ease-snap) ${
                      expanded === item.label ? "rotate-180" : ""
                    }`}
                    strokeWidth={1.75}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-(--ease-out-expo) ${
                    expanded === item.label
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
                  }`}
                >
                  <div
                    className="overflow-hidden"
                    inert={expanded !== item.label}
                  >
                    {item.groups.map((group) => (
                      <div key={group.title} className="pb-4">
                        <p className="pb-2 text-label font-bold tracking-[0.04em] text-teal-deep">
                          {group.title}
                        </p>
                        <ul className="grid grid-cols-2 gap-x-4">
                          {group.links.map((link) => (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                className="flex min-h-11 items-center text-body font-medium text-ink/85"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <Link
                      href={item.href}
                      className="mb-4 flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-semibold text-teal-deep"
                    >
                      {allLabelFor(item.href)}
                      <ArrowRight
                        aria-hidden
                        className="size-4"
                        strokeWidth={2}
                      />
                    </Link>
                  </div>
                </div>
              </li>
            ) : (
              <li key={item.label} className="border-b border-ink/12">
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="flex min-h-14 items-center text-lead font-bold text-ink aria-[current=page]:text-teal-deep"
                >
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>
      </nav>
    </div>
  );
}

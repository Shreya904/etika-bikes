"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { asset } from "@/lib/site-assets";
import { useTranslations } from "@/compat/intl";
import Link from "@/compat/link";
import Image from "@/compat/image";
import { useParams, usePathname } from "@/compat/navigation";
import { type Locale } from "@/i18n";
import { mainNavigation, type NavItem } from "@/lib/navigation";
import { getFullPath, type routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { NodeRule, WheelRings } from "@/components/decor/BikeDecor";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { isNavItemActive } from "./Navigation";

type RouteKey = keyof typeof routes;

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [openSubMenus, setOpenSubMenus] = useState<Set<string>>(new Set());
  const t = useTranslations("nav");
  const tCommon = useTranslations("common");
  const params = useParams();
  const pathname = usePathname();
  const locale = params.lang as Locale;
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  // Any navigation (a menu link or a language change) closes the menu.
  useEffect(() => setIsOpen(false), [pathname]);

  // While open: lock the page behind and move focus into the panel.
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => closeButtonRef.current?.focus());
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const close = () => {
    setIsOpen(false);
    openButtonRef.current?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      close();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
      "a[href], button:not([disabled])",
    );
    const first = focusable?.[0];
    const last = focusable?.[focusable.length - 1];
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const toggleSubMenu = (labelKey: string) => {
    const next = new Set(openSubMenus);
    if (next.has(labelKey)) next.delete(labelKey);
    else next.add(labelKey);
    setOpenSubMenus(next);
  };

  const underConstruction = (item: NavItem) =>
    item.underConstruction && (
      <span className="ml-2 text-xs text-bamboo-500">({t("underConstruction")})</span>
    );

  const renderChild = (item: NavItem) => {
    const active = isNavItemActive(item, locale, pathname);
    return (
      <li key={item.labelKey}>
        <Link
          href={getFullPath(item.route as RouteKey, locale)}
          onClick={() => setIsOpen(false)}
          aria-current={active ? "page" : undefined}
          className={cn(
            "flex min-h-12 items-center gap-3 py-2 pl-1 text-lg",
            active ? "text-primary-700" : "text-gray-800",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "h-2 w-2 shrink-0 rounded-full border border-primary-600",
              active && "bg-primary-600",
            )}
          />
          <span className="text-inherit">
            {t(item.labelKey)}
            {underConstruction(item)}
          </span>
        </Link>
        {item.children?.length ? (
          <ul className="ml-4 border-l border-bamboo-300 pl-3">{item.children.map(renderChild)}</ul>
        ) : null}
      </li>
    );
  };

  const panel = (
    <div
      ref={panelRef}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={tCommon("menu")}
      inert={!isOpen}
      onKeyDown={onKeyDown}
      className={cn(
        "fixed inset-0 z-50 flex flex-col overflow-hidden bg-bamboo-50 duration-300 motion-reduce:transition-none lg:hidden",
        // Visibility flips at once on opening (so focus can land) and after the fade on closing.
        isOpen
          ? "visible opacity-100 transition-opacity"
          : "invisible opacity-0 transition-[opacity,visibility]",
      )}
    >
      <WheelRings className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 text-bamboo-200" />

      <div className="relative flex h-20 shrink-0 items-center justify-between px-4 sm:px-6">
        <Link href={getFullPath("home", locale)} onClick={() => setIsOpen(false)}>
          <Image
            src={asset("/logos/etika_main_logo.png")}
            alt="Etika Bikes"
            width={160}
            height={48}
            className="h-10 w-auto object-contain"
          />
        </Link>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={close}
          aria-label={tCommon("close")}
          className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-bamboo-400 text-primary-800 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeWidth={1.5} d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
      <NodeRule className="mx-4 shrink-0 sm:mx-6" />

      <nav className="relative flex-1 overflow-y-auto overscroll-contain px-4 pb-8 pt-2 sm:px-6">
        <ul>
          {mainNavigation.map((item, index) => {
            const hasChildren = Boolean(item.children?.length);
            const isSubMenuOpen = openSubMenus.has(item.labelKey);
            const active = isNavItemActive(item, locale, pathname);
            const rowClass = cn(
              "flex min-h-16 w-full items-center justify-between gap-4 py-3 text-left text-2xl",
              active ? "text-primary-700" : "text-gray-900",
            );
            return (
              <li
                key={item.labelKey}
                style={{ transitionDelay: isOpen ? `${80 + index * 45}ms` : "0ms" }}
                className={cn(
                  "border-b border-bamboo-300 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none",
                  isOpen ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
                )}
              >
                {hasChildren ? (
                  <>
                    <button
                      type="button"
                      onClick={() => toggleSubMenu(item.labelKey)}
                      aria-expanded={isSubMenuOpen}
                      className={cn(rowClass, "cursor-pointer")}
                    >
                      <span className="text-inherit">
                        {t(item.labelKey)}
                        {underConstruction(item)}
                      </span>
                      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-bamboo-400">
                        <span className="absolute h-px w-3.5 bg-primary-800" />
                        <span
                          className={cn(
                            "absolute h-3.5 w-px bg-primary-800 transition-transform duration-300",
                            isSubMenuOpen && "rotate-90",
                          )}
                        />
                      </span>
                    </button>
                    <div
                      inert={!isSubMenuOpen}
                      className={cn(
                        "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
                        isSubMenuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                      )}
                    >
                      <ul className="overflow-hidden">
                        {item.children?.map(renderChild)}
                        <li aria-hidden="true" className="h-3" />
                      </ul>
                    </div>
                  </>
                ) : (
                  <Link
                    href={getFullPath(item.route as RouteKey, locale)}
                    onClick={() => setIsOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={rowClass}
                  >
                    <span className="text-inherit">
                      {t(item.labelKey)}
                      {underConstruction(item)}
                    </span>
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="relative flex shrink-0 justify-center border-t border-bamboo-300 px-4 py-4">
        <LanguageSwitcher />
      </div>
    </div>
  );

  return (
    <>
      <button
        ref={openButtonRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={tCommon("menu")}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        className="flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full border border-bamboo-300 transition-colors hover:bg-bamboo-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700 lg:hidden"
      >
        <span className="h-px w-5 bg-primary-800" />
        <span className="h-px w-5 bg-primary-800" />
        <span className="h-px w-3 -translate-x-1 bg-primary-800" />
      </button>
      {mounted && createPortal(panel, document.body)}
    </>
  );
}

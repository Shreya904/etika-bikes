"use client";

import { useState } from "react";
import { useTranslations } from "@/compat/intl";
import Link from "@/compat/link";
import { useParams, usePathname } from "@/compat/navigation";
import { type Locale } from "@/i18n";
import { mainNavigation, type NavItem } from "@/lib/navigation";
import { getFullPath, type routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

type RouteKey = keyof typeof routes;

const stripSlash = (path: string) => (path.length > 1 ? path.replace(/\/$/, "") : path);

/** True when the item, or one of its children, is the page being viewed. */
export function isNavItemActive(item: NavItem, locale: Locale, pathname: string): boolean {
  if (item.children?.some((child) => isNavItemActive(child, locale, pathname))) return true;
  if (item.children?.length) return false;
  return stripSlash(getFullPath(item.route as RouteKey, locale)) === stripSlash(pathname);
}

export function Navigation() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const t = useTranslations("nav");
  const params = useParams();
  const pathname = usePathname();
  const locale = params.lang as Locale;

  const label = (item: NavItem) => (
    <>
      {t(item.labelKey)}
      {item.underConstruction && (
        <span className="ml-2 text-xs text-gray-500">({t("underConstruction")})</span>
      )}
    </>
  );

  const renderItems = (items: NavItem[], level = 0) => (
    <ul className={cn(level > 0 && "ml-4 border-l border-bamboo-200")}>
      {items.map((item) => {
        const active = isNavItemActive(item, locale, pathname);
        return (
          <li key={item.labelKey}>
            <Link
              href={getFullPath(item.route as RouteKey, locale)}
              onClick={() => setOpenMenu(null)}
              aria-current={active && !item.children?.length ? "page" : undefined}
              className={cn(
                "group/item flex items-center gap-3 px-5 py-3 text-sm transition-colors hover:bg-bamboo-50 focus-visible:bg-bamboo-50 focus-visible:outline-none",
                active ? "text-primary-700" : "text-gray-800 hover:text-primary-700",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "h-2 w-2 shrink-0 rounded-full border border-primary-600 transition-colors group-hover/item:bg-primary-600",
                  active && "bg-primary-600",
                )}
              />
              <span>{label(item)}</span>
            </Link>
            {item.children?.length ? renderItems(item.children, level + 1) : null}
          </li>
        );
      })}
    </ul>
  );

  const linkClass = (active: boolean, open = false) =>
    cn(
      "group/top relative flex cursor-pointer items-center gap-1.5 px-3 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700 xl:px-4",
      active || open ? "text-primary-700" : "text-gray-800 hover:text-primary-700",
    );

  const underline = (active: boolean, open = false) => (
    <span
      aria-hidden="true"
      className={cn(
        "absolute inset-x-3 -bottom-0.5 h-[2px] origin-left rounded-full bg-primary-600 transition-transform duration-300 xl:inset-x-4",
        active || open ? "scale-x-100" : "scale-x-0 group-hover/top:scale-x-100",
      )}
    />
  );

  return (
    <nav className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {mainNavigation.map((item) => {
          const hasChildren = Boolean(item.children?.length);
          const isOpen = openMenu === item.labelKey;
          const active = isNavItemActive(item, locale, pathname);

          if (!hasChildren) {
            return (
              <li key={item.labelKey}>
                <Link
                  href={getFullPath(item.route as RouteKey, locale)}
                  aria-current={active ? "page" : undefined}
                  className={linkClass(active)}
                >
                  {t(item.labelKey)}
                  {item.underConstruction && <span className="ml-1 text-xs text-bamboo-400">*</span>}
                  {underline(active)}
                </Link>
              </li>
            );
          }

          return (
            <li
              key={item.labelKey}
              className="relative"
              onMouseEnter={() => setOpenMenu(item.labelKey)}
              onMouseLeave={() => setOpenMenu(null)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpenMenu(null);
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape") setOpenMenu(null);
              }}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-haspopup="true"
                onClick={() => setOpenMenu(isOpen ? null : item.labelKey)}
                className={linkClass(active, isOpen)}
              >
                {t(item.labelKey)}
                {item.underConstruction && <span className="text-xs text-bamboo-400">*</span>}
                <svg
                  className={cn("h-3.5 w-3.5 transition-transform duration-300", isOpen && "rotate-180")}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                </svg>
                {underline(active, isOpen)}
              </button>

              <div
                className={cn(
                  "absolute left-0 top-full z-50 w-72 pt-3 transition-[opacity,transform,visibility] duration-200 ease-out",
                  isOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
                )}
              >
                <div className="overflow-hidden rounded-2xl rounded-tl-none border border-bamboo-200 bg-white py-2 shadow-[0_24px_50px_-24px_rgba(49,39,26,0.45)]">
                  {item.children && renderItems(item.children)}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

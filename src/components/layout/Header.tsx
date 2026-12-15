"use client";

import { useEffect, useState } from "react";
import { asset } from "@/lib/site-assets";
import Link from "@/compat/link";
import Image from "@/compat/image";
import { useParams } from "@/compat/navigation";
import { type Locale } from "@/i18n";
import { getFullPath } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Navigation } from "./Navigation";
import { MobileMenu } from "./MobileMenu";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Header() {
  const params = useParams();
  const locale = params.lang as Locale;
  const [scrolled, setScrolled] = useState(false);

  // Condense the bar once the page has moved.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full bg-white/90 backdrop-blur transition-shadow duration-300",
        scrolled && "shadow-[0_14px_30px_-22px_rgba(49,39,26,0.55)]",
      )}
    >
      <Container maxWidth="2xl">
        <div
          className={cn(
            "flex items-center justify-between gap-4 transition-[height] duration-300 sm:gap-8",
            scrolled ? "h-16" : "h-20",
          )}
        >
          <Link
            href={getFullPath("home", locale)}
            className="flex shrink-0 items-center rounded-sm transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-700"
          >
            <Image
              src={asset("/logos/etika_main_logo.png")}
              alt="Etika Bikes"
              width={160}
              height={48}
              className={cn(
                "w-auto object-contain transition-[height] duration-300",
                scrolled ? "h-9" : "h-10 sm:h-12",
              )}
              priority
            />
          </Link>

          <div className="hidden flex-1 justify-center lg:flex">
            <Navigation />
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <LanguageSwitcher />
            <MobileMenu />
          </div>
        </div>
      </Container>
      <div aria-hidden="true" className="h-px bg-bamboo-200" />
    </header>
  );
}

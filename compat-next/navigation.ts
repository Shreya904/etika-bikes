"use client";

import { useParams as useNextParams, usePathname as useNextPathname } from "next/navigation";

export function useParams(): { lang: string; slug?: string } {
  const params = useNextParams<{ lang?: string; slug?: string }>();
  return {
    lang: params.lang ?? "",
    ...(params.slug ? { slug: params.slug } : {}),
  };
}

export function usePathname(): string {
  return useNextPathname() ?? "/";
}

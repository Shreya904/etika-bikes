import { useLocation, useParams as useRouterParams } from "@tanstack/react-router";

// Stand-ins for the next/navigation hooks the migrated components use.
export function useParams(): { lang: string; slug?: string } {
  const params = useRouterParams({ strict: false });
  return {
    lang: params.lang ?? "",
    ...(params.slug ? { slug: params.slug } : {}),
  };
}

export function usePathname(): string {
  return useLocation({ select: (location) => location.pathname });
}

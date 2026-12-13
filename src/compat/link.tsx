import { Link as RouterLink } from "@tanstack/react-router";
import type { AnchorHTMLAttributes } from "react";

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
};

// Stand-in for next/link: in-app "/lang" and "/lang/slug" paths use the router,
// everything else (mailto:, tel:, external sites) renders a plain anchor.
export default function Link({ href, ...anchorProps }: LinkProps) {
  // The router link takes the same anchor attributes; its own prop types are stricter.
  const rest: Record<string, unknown> = anchorProps;
  const match = /^\/([^/?#]+)(?:\/([^/?#]+))?\/?$/.exec(href);
  const lang = match?.[1];
  const slug = match?.[2];

  if (lang && slug) {
    return <RouterLink to="/$lang/$slug" params={{ lang, slug }} {...rest} />;
  }
  if (lang) {
    // Exact matching, so the home link is not marked current on every page under it.
    return (
      <RouterLink to="/$lang" params={{ lang }} activeOptions={{ exact: true }} {...rest} />
    );
  }
  return <a href={href} {...anchorProps} />;
}

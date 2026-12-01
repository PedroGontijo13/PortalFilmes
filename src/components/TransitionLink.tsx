"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ComponentProps, type MouseEvent } from "react";

// Resolved when the route has changed, which lets the browser animate between
// the old page and the new one.
let settle: (() => void) | null = null;

/** Mounted once in the layout: tells a running transition that the new page is in. */
export function TransitionSettler() {
  const pathname = usePathname();
  useEffect(() => {
    settle?.();
    settle = null;
  }, [pathname]);
  return null;
}

type Props = ComponentProps<typeof Link> & {
  /** Selector, inside the link, of the element that should travel to the next page. */
  travel?: string;
};

/**
 * A link whose marked element (the poster) morphs into the matching element of
 * the next page. Falls back to a normal link without the View Transitions API,
 * with reduced motion, or when the click opens a new tab.
 */
export default function TransitionLink({ travel = "[data-travel]", onClick, href, ...rest }: Props) {
  const router = useRouter();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (typeof document.startViewTransition !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const traveller = event.currentTarget.querySelector<HTMLElement>(travel);
    if (!traveller) return;

    event.preventDefault();
    traveller.style.viewTransitionName = "poster-hero";

    const transition = document.startViewTransition(
      () =>
        new Promise<void>((resolve) => {
          settle = resolve;
          router.push(String(href));
          // Never hold the page for a slow response.
          window.setTimeout(resolve, 1200);
        })
    );
    transition.finished.finally(() => {
      traveller.style.viewTransitionName = "";
    });
  };

  return <Link href={href} onClick={handleClick} {...rest} />;
}

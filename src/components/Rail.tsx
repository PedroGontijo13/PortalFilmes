"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A horizontal strip with previous/next buttons. Its items light up one after
 * the other the first time the strip scrolls into view.
 */
export default function Rail({ title, children }: { title: string; children: React.ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const section = useRef<HTMLElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [lit, setLit] = useState<"idle" | "armed" | "lit">("idle");
  const id = `rail-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  useEffect(() => {
    const list = track.current;
    if (!list) return;
    const measure = () =>
      setEdges({
        start: list.scrollLeft <= 4,
        end: list.scrollLeft + list.clientWidth >= list.scrollWidth - 4,
      });
    measure();
    list.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      list.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    const node = section.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Strips already on screen stay as they are; only the ones below wait dark.
    if (node.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    setLit("armed");
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Also light a strip the visitor jumped past, so it is never left dark.
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          setLit("lit");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const scroll = (direction: 1 | -1) => {
    const list = track.current;
    if (!list) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollBy({ left: direction * list.clientWidth * 0.85, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section ref={section} aria-labelledby={id} data-lit={lit}>
      <div className="flex items-end justify-between gap-4">
        <h2 id={id} className="font-marquee text-3xl uppercase tracking-wide">
          {title}
        </h2>
        <div className="hidden gap-2 sm:flex">
          <button type="button" className="rail-arrow" onClick={() => !edges.start && scroll(-1)} aria-disabled={edges.start} aria-label={`Voltar em ${title}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" className="rail-arrow" onClick={() => !edges.end && scroll(1)} aria-disabled={edges.end} aria-label={`Avançar em ${title}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
      <ul ref={track} className="rail" data-start={edges.start} data-end={edges.end}>
        {children}
      </ul>
    </section>
  );
}

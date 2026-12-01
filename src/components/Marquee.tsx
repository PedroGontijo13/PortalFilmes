"use client";

import { useEffect, useState } from "react";
import TransitionLink from "./TransitionLink";
import { score } from "@/lib/format";

export type MarqueeMovie = {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path: string | null;
  score: number | null;
  genres: string[];
};

const HOLD = 4500;

/**
 * The street-cinema front: a letter board with what is showing and, beside it,
 * the lit poster case. The case shows the title in focus and, left alone,
 * walks through the programme.
 */
export default function Marquee({ movies }: { movies: MarqueeMovie[] }) {
  const [active, setActive] = useState(0);
  // Hover and keyboard focus each hold the case on their own, so leaving with
  // the mouse does not restart the rotation under a focused title.
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const held = hovering || focused;
  const rotates = movies.length > 1;

  useEffect(() => {
    if (held || !rotates) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % movies.length), HOLD);
    return () => window.clearInterval(timer);
  }, [held, rotates, movies.length]);

  if (movies.length === 0) return null;

  // The list can get shorter when the page data refreshes.
  const shown = Math.min(active, movies.length - 1);
  const current = movies[shown];

  return (
    <section
      aria-labelledby="marquee-title"
      className="marquee rounded-xl bg-[#0B0918] p-2 shadow-[0_30px_80px_-20px_rgba(255,200,61,0.25)] sm:p-3"
      onPointerEnter={() => setHovering(true)}
      onPointerLeave={() => setHovering(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        // Focus moving between two titles is still focus inside the marquee.
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="bulbs" aria-hidden="true" />

      <div className="grid grid-cols-[minmax(0,1fr)] gap-2 sm:gap-3 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div className="marquee-panel rounded-md bg-panel px-4 pb-2 pt-5 text-letter sm:px-8 sm:pt-7">
          <h1 id="marquee-title" className="font-marquee text-xl uppercase tracking-[0.08em] text-ticket sm:text-2xl">
            Em cartaz no Brasil
          </h1>
          <ol className="mt-2">
            {movies.map((movie, index) => (
              <li
                key={movie.id}
                className="marquee-row border-t-2 border-letter/15"
                style={{ "--i": index } as React.CSSProperties}
              >
                <TransitionLink
                  href={`/filme/${movie.id}`}
                  travel="[data-none]"
                  className="group flex items-baseline justify-between gap-4 py-2 sm:py-3"
                  onPointerEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  aria-current={index === shown ? "true" : undefined}
                >
                  <span
                    className={`truncate font-marquee text-[clamp(1.6rem,4.6vw,3.1rem)] font-bold uppercase leading-none tracking-wide transition-colors duration-300 ${
                      index === shown ? "text-ticket" : "group-hover:text-ticket"
                    }`}
                  >
                    {movie.title}
                  </span>
                  {movie.score != null && (
                    <span className="shrink-0 font-marquee text-xl tabular-nums text-letter/70 sm:text-2xl">
                      <span className="sr-only">Nota </span>
                      {score(movie.score)}
                    </span>
                  )}
                </TransitionLink>
              </li>
            ))}
          </ol>
        </div>

        {/* The poster case. Decorative twin of the list, so it is hidden from assistive tech. */}
        <TransitionLink
          href={`/filme/${current.id}`}
          className="poster-case group relative block overflow-hidden rounded-md bg-dusk"
          tabIndex={-1}
          aria-hidden="true"
        >
          {movies.map((movie, index) => {
            const poster = movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : null;
            const backdrop = movie.backdrop_path ? `https://image.tmdb.org/t/p/w780${movie.backdrop_path}` : poster;
            return (
              <picture key={movie.id}>
                {poster && <source media="(min-width: 1024px)" srcSet={poster} />}
                <img
                  src={backdrop ?? ""}
                  alt=""
                  loading={index === 0 ? "eager" : "lazy"}
                  data-travel={index === shown ? "" : undefined}
                  className={`poster-case__image ${index === shown ? "is-active" : ""}`}
                />
              </picture>
            );
          })}
          <span className="poster-case__caption">
            <span className="block font-marquee text-2xl font-bold uppercase leading-none tracking-wide lg:hidden">
              {current.title}
            </span>
            {current.genres.length > 0 && (
              <span className="mt-1 block text-sm font-semibold text-white/90">{current.genres.join(" e ")}</span>
            )}
          </span>
          {rotates && <span className="poster-case__progress" key={`${shown}-${held}`} data-held={held} />}
        </TransitionLink>
      </div>

      <div className="bulbs" aria-hidden="true" />
    </section>
  );
}

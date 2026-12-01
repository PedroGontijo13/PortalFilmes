import Link from "next/link";
import { score } from "@/lib/format";
import type { MovieSummary } from "@/lib/tmdb";

/** The street-cinema letter board: what is showing, set in rails of movable type. */
export default function Marquee({ movies }: { movies: MovieSummary[] }) {
  return (
    <section aria-labelledby="marquee-title" className="rounded-xl bg-[#0B0918] p-2 shadow-[0_30px_80px_-20px_rgba(255,200,61,0.25)] sm:p-3">
      <div className="bulbs" aria-hidden="true" />
      <div className="rounded-md bg-panel px-4 pb-2 pt-5 text-letter shadow-[inset_0_0_60px_rgba(255,170,60,0.35)] sm:px-8 sm:pt-7">
        <h1 id="marquee-title" className="font-marquee text-xl uppercase tracking-[0.08em] text-ticket sm:text-2xl">
          Em cartaz no Brasil
        </h1>
        <ol className="mt-2">
          {movies.map((movie) => (
            <li key={movie.id} className="border-t-2 border-letter/15">
              <Link
                href={`/filme/${movie.id}`}
                className="group flex items-baseline justify-between gap-4 py-2 sm:py-3"
              >
                <span className="truncate font-marquee text-[clamp(1.6rem,5.2vw,3.5rem)] font-bold uppercase leading-none tracking-wide group-hover:text-ticket">
                  {movie.title}
                </span>
                {movie.vote_count > 0 && (
                  <span className="shrink-0 font-marquee text-xl tabular-nums text-letter/70 sm:text-2xl">
                    <span className="sr-only">Nota </span>
                    {score(movie.vote_average)}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ol>
      </div>
      <div className="bulbs" aria-hidden="true" />
    </section>
  );
}

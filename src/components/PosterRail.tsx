import PosterCard from "./PosterCard";
import type { MovieSummary } from "@/lib/tmdb";

export default function PosterRail({ title, movies }: { title: string; movies: MovieSummary[] }) {
  if (movies.length === 0) return null;
  const id = `rail-${title.toLowerCase().replace(/[^a-z]+/g, "-")}`;

  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="font-marquee text-3xl uppercase tracking-wide">
        {title}
      </h2>
      <ul className="rail mt-4">
        {movies.map((movie) => (
          <li key={movie.id} className="w-36 shrink-0 snap-start sm:w-44">
            <PosterCard movie={movie} />
          </li>
        ))}
      </ul>
    </section>
  );
}

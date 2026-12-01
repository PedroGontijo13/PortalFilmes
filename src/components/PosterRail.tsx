import PosterCard from "./PosterCard";
import Rail from "./Rail";
import type { CardMovie } from "@/lib/cards";

export default function PosterRail({ title, movies }: { title: string; movies: CardMovie[] }) {
  if (movies.length === 0) return null;

  return (
    <Rail title={title}>
      {movies.map((movie, index) => (
        <li
          key={movie.id}
          className="rail-item w-40 shrink-0 snap-start sm:w-48"
          style={{ "--i": Math.min(index, 9) } as React.CSSProperties}
        >
          <PosterCard movie={movie} />
        </li>
      ))}
    </Rail>
  );
}

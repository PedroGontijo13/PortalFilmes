"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, type PointerEvent } from "react";
import TransitionLink from "./TransitionLink";
import { score as formatScore } from "@/lib/format";

export type PosterCardMovie = {
  id: number;
  title: string;
  poster_path: string | null;
  year?: string;
  score?: number | null;
  genres?: string[];
  opens?: string;
};

export function Poster({ path, title, size = "w342" }: { path: string | null; title: string; size?: "w342" | "w500" }) {
  if (!path) {
    return (
      <div className="flex aspect-[2/3] w-full items-center justify-center rounded-md bg-dusk p-3 text-center font-marquee text-xl uppercase leading-tight text-haze">
        {title}
      </div>
    );
  }
  return (
    <img
      src={`https://image.tmdb.org/t/p/${size}${path}`}
      alt={`Pôster de ${title}`}
      loading="lazy"
      decoding="async"
      className="aspect-[2/3] w-full rounded-md bg-dusk object-cover"
    />
  );
}

const MAX_TILT = 9;

export default function PosterCard({ movie, children }: { movie: PosterCardMovie; children?: React.ReactNode }) {
  const face = useRef<HTMLDivElement>(null);

  // The poster leans toward the pointer and a highlight follows it, like a
  // glossy one-sheet catching the lobby lights.
  const tilt = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !face.current) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    face.current.style.setProperty("--ry", `${(x - 0.5) * 2 * MAX_TILT}deg`);
    face.current.style.setProperty("--rx", `${(0.5 - y) * 2 * MAX_TILT}deg`);
    face.current.style.setProperty("--gx", `${x * 100}%`);
    face.current.style.setProperty("--gy", `${y * 100}%`);
  };

  const rest = () => {
    face.current?.style.setProperty("--rx", "0deg");
    face.current?.style.setProperty("--ry", "0deg");
  };

  const stub = movie.opens ?? (movie.score != null ? formatScore(movie.score) : null);

  return (
    <div className="poster-card">
      <TransitionLink href={`/filme/${movie.id}`} className="group block">
        <div className="poster-stage" onPointerMove={tilt} onPointerLeave={rest}>
          <div ref={face} className="poster-face" data-travel>
            <Poster path={movie.poster_path} title={movie.title} />
            <span className="poster-glare" aria-hidden="true" />

            {stub && (
              <span className="stub">
                <span className="sr-only">{movie.opens ? "Estreia em " : "Nota "}</span>
                {stub}
              </span>
            )}

            {movie.genres && movie.genres.length > 0 && (
              <span className="poster-info" aria-hidden="true">
                {movie.genres.join(" e ")}
              </span>
            )}
          </div>
        </div>
        <p className="mt-3 font-semibold leading-snug group-hover:text-bulb">{movie.title}</p>
      </TransitionLink>
      {movie.year && <p className="text-sm text-haze">{movie.year}</p>}
      {children}
    </div>
  );
}

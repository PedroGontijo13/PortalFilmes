import { year } from "./format";
import type { MovieSummary } from "./tmdb";

/** What a poster card needs, and nothing else, so little data crosses to the browser. */
export type CardMovie = {
  id: number;
  title: string;
  poster_path: string | null;
  year: string;
  score: number | null;
  genres: string[];
  /** "12 dez", shown on the stub of films that have not premiered yet. */
  opens?: string;
};

export function toCard(movie: MovieSummary, genreNames: Record<number, string> = {}, upcoming = false): CardMovie {
  const date = movie.release_date ? new Date(`${movie.release_date}T12:00:00Z`) : null;
  const opens =
    upcoming && date && !Number.isNaN(date.getTime())
      ? new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "short", timeZone: "UTC" })
          .format(date)
          .replace(".", "")
          .replace(" de ", " ")
      : undefined;

  return {
    id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path,
    year: year(movie.release_date),
    score: movie.vote_count > 0 ? movie.vote_average : null,
    genres: (movie.genre_ids ?? []).map((id) => genreNames[id]).filter(Boolean).slice(0, 2),
    opens,
  };
}

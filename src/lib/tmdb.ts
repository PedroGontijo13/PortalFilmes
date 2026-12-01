import "server-only";

const API = "https://api.themoviedb.org/3";
const HOUR = 60 * 60;

export type MovieSummary = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date?: string;
  vote_average: number;
  vote_count: number;
  genre_ids?: number[];
};

export type Person = { id: number; name: string; character?: string; job?: string; profile_path: string | null };
export type Provider = { provider_id: number; provider_name: string; logo_path: string | null };

export type MovieDetails = MovieSummary & {
  tagline: string;
  runtime: number | null;
  genres: { id: number; name: string }[];
  original_title: string;
  credits?: { cast: Person[]; crew: Person[] };
  videos?: { results: { key: string; site: string; type: string; official: boolean }[] };
  recommendations?: { results: MovieSummary[] };
  "watch/providers"?: {
    results: Record<string, { link?: string; flatrate?: Provider[]; free?: Provider[]; ads?: Provider[]; rent?: Provider[]; buy?: Provider[] }>;
  };
  release_dates?: {
    results: { iso_3166_1: string; release_dates: { certification: string }[] }[];
  };
};

export const hasTmdbKey = () => Boolean(process.env.TMDB_API_KEY);

export class TmdbError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
  }
}

async function tmdb<T>(path: string, params: Record<string, string> = {}, revalidate = HOUR): Promise<T> {
  const key = process.env.TMDB_API_KEY;
  if (!key) throw new TmdbError("TMDB_API_KEY is not set");

  const query = new URLSearchParams({ language: "pt-BR", ...params, api_key: key });
  const res = await fetch(`${API}${path}?${query}`, { next: { revalidate } });
  if (!res.ok) throw new TmdbError(`TMDB answered ${res.status} for ${path}`, res.status);
  return res.json();
}

type Page = { results: MovieSummary[] };
const list = async (path: string, params: Record<string, string> = {}) =>
  (await tmdb<Page>(path, { region: "BR", ...params })).results;

export const getNowPlaying = () => list("/movie/now_playing");
export const getPopular = () => list("/movie/popular");
export const getTopRated = () => list("/movie/top_rated");
export const getUpcoming = () => list("/movie/upcoming");

/** Genre id -> name in Portuguese. Changes almost never, so it is cached for a day. */
export async function getGenreNames(): Promise<Record<number, string>> {
  // Genres are a small label on the cards; a failure here must not take a page down.
  try {
    const data = await tmdb<{ genres?: { id: number; name: string }[] }>("/genre/movie/list", {}, 24 * HOUR);
    return Object.fromEntries((data.genres ?? []).map((genre) => [genre.id, genre.name]));
  } catch (error) {
    console.error("Genre list request failed:", error);
    return {};
  }
}

export async function searchMovies(query: string) {
  const data = await tmdb<Page>("/search/movie", { query, include_adult: "false" }, 10 * 60);
  return data.results;
}

/** Returns null when the id does not exist, so the page can answer 404. */
export async function getMovie(id: number): Promise<MovieDetails | null> {
  try {
    return await tmdb<MovieDetails>(
      `/movie/${id}`,
      {
        append_to_response: "credits,videos,recommendations,watch/providers,release_dates",
        include_video_language: "pt,en",
      },
      24 * HOUR
    );
  } catch (error) {
    if (error instanceof TmdbError && error.status === 404) return null;
    throw error;
  }
}

export function image(path: string | null | undefined, size: "w92" | "w185" | "w342" | "w500" | "w780" | "w1280") {
  return path ? `https://image.tmdb.org/t/p/${size}${path}` : null;
}

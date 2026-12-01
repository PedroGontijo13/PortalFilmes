import Marquee from "@/components/Marquee";
import PosterRail from "@/components/PosterRail";
import { toCard } from "@/lib/cards";
import { getGenreNames, getNowPlaying, getPopular, getTopRated, getUpcoming, hasTmdbKey } from "@/lib/tmdb";

export const revalidate = 3600;

export default async function Home() {
  // Lets the project build and explain itself before a key is configured.
  if (!hasTmdbKey()) {
    return (
      <div className="py-16">
        <h1 className="font-marquee text-5xl uppercase tracking-wide">Falta a chave do TMDB</h1>
        <p className="mt-3 max-w-[60ch] text-lg text-haze">
          Defina TMDB_API_KEY no arquivo .env.local (ou nas variáveis do projeto na Vercel) e
          reinicie o servidor. O README explica onde gerar a chave.
        </p>
      </div>
    );
  }

  const [nowPlaying, popular, topRated, upcoming, genres] = await Promise.all([
    getNowPlaying(),
    getPopular(),
    getTopRated(),
    getUpcoming(),
    getGenreNames(),
  ]);

  // Release dates are Brazilian, so "today" is the date in Brazil, not in UTC.
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date());
  const onMarquee = nowPlaying.slice(0, 5);
  const marqueeIds = new Set(onMarquee.map((movie) => movie.id));
  const cards = (movies: typeof nowPlaying, upcomingRail = false) =>
    movies.map((movie) => toCard(movie, genres, upcomingRail));

  return (
    <div className="space-y-12 pt-2">
      <Marquee
        movies={onMarquee.map((movie) => ({
          id: movie.id,
          title: movie.title,
          poster_path: movie.poster_path,
          backdrop_path: movie.backdrop_path,
          score: movie.vote_count > 0 ? movie.vote_average : null,
          genres: toCard(movie, genres).genres,
        }))}
      />
      <PosterRail title="Também em cartaz" movies={cards(nowPlaying.filter((movie) => !marqueeIds.has(movie.id)))} />
      <PosterRail title="Populares" movies={cards(popular)} />
      <PosterRail title="Mais bem avaliados" movies={cards(topRated)} />
      <PosterRail
        title="Em breve"
        movies={cards(upcoming.filter((movie) => (movie.release_date ?? "") > today), true)}
      />
    </div>
  );
}

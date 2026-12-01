import Marquee from "@/components/Marquee";
import PosterRail from "@/components/PosterRail";
import { getNowPlaying, getPopular, getTopRated, getUpcoming, hasTmdbKey } from "@/lib/tmdb";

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

  const [nowPlaying, popular, topRated, upcoming] = await Promise.all([
    getNowPlaying(),
    getPopular(),
    getTopRated(),
    getUpcoming(),
  ]);

  // Release dates are Brazilian, so "today" is the date in Brazil, not in UTC.
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date());
  const onMarquee = nowPlaying.slice(0, 5);
  const marqueeIds = new Set(onMarquee.map((movie) => movie.id));

  return (
    <div className="space-y-14 pt-2">
      <Marquee movies={onMarquee} />
      <PosterRail title="Também em cartaz" movies={nowPlaying.filter((movie) => !marqueeIds.has(movie.id))} />
      <PosterRail title="Populares" movies={popular} />
      <PosterRail title="Mais bem avaliados" movies={topRated} />
      <PosterRail title="Em breve" movies={upcoming.filter((movie) => (movie.release_date ?? "") > today)} />
    </div>
  );
}

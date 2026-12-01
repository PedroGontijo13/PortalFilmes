import Marquee from "@/components/Marquee";
import PosterRail from "@/components/PosterRail";
import { getNowPlaying, getPopular, getTopRated, getUpcoming } from "@/lib/tmdb";

export const revalidate = 3600;

export default async function Home() {
  const [nowPlaying, popular, topRated, upcoming] = await Promise.all([
    getNowPlaying(),
    getPopular(),
    getTopRated(),
    getUpcoming(),
  ]);

  const today = new Date().toISOString().slice(0, 10);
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

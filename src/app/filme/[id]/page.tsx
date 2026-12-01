/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Poster } from "@/components/PosterCard";
import PosterRail from "@/components/PosterRail";
import Rail from "@/components/Rail";
import TrailerButton from "@/components/TrailerButton";
import ReviewForm from "@/components/ReviewForm";
import WatchlistButton from "@/components/WatchlistButton";
import { count, longDate, runtime, score, year } from "@/lib/format";
import { toCard } from "@/lib/cards";
import { getGenreNames, getMovie, image, type Provider } from "@/lib/tmdb";

type Props = { params: Promise<{ id: string }> };

export const revalidate = 86400;

// No pages are built ahead of time; each film is rendered on first visit and
// then served from the cache for a day.
export const generateStaticParams = async () => [];

async function load(params: Props["params"]) {
  const { id } = await params;
  // No leading zeros, so each film has exactly one address.
  if (!/^[1-9]\d{0,8}$/.test(id)) return null;
  return getMovie(Number(id));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const movie = await load(params);
  if (!movie) return { title: "Filme não encontrado" };
  return {
    title: `${movie.title}${movie.release_date ? ` (${year(movie.release_date)})` : ""}`,
    description: movie.overview || `Elenco, trailer e onde assistir ${movie.title}.`,
  };
}

export default async function MoviePage({ params }: Props) {
  const [movie, genreNames] = await Promise.all([load(params), getGenreNames()]);
  if (!movie) notFound();

  const backdrop = image(movie.backdrop_path, "w1280");
  const directors = movie.credits?.crew.filter((person) => person.job === "Director") ?? [];
  const cast = movie.credits?.cast.slice(0, 14) ?? [];
  const trailer =
    movie.videos?.results.find((video) => video.site === "YouTube" && video.type === "Trailer" && video.official) ??
    movie.videos?.results.find((video) => video.site === "YouTube" && video.type === "Trailer");
  const brazil = movie["watch/providers"]?.results.BR;
  const hasProviders = [brazil?.flatrate, brazil?.free, brazil?.ads, brazil?.rent, brazil?.buy].some(
    (providers) => (providers?.length ?? 0) > 0
  );
  const certification = movie.release_dates?.results
    .find((entry) => entry.iso_3166_1 === "BR")
    ?.release_dates.find((release) => release.certification)?.certification;

  const facts = [
    year(movie.release_date),
    runtime(movie.runtime),
    certification ? `classificação ${certification}` : "",
    movie.genres.map((genre) => genre.name).join(", "),
  ].filter(Boolean);

  return (
    <article>
      {backdrop && (
        <div className="relative -mx-5 h-56 overflow-hidden sm:-mx-8 sm:h-80 lg:h-96">
          <img src={backdrop} alt="" className="h-full w-full object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-t from-night via-night/50 to-transparent" />
        </div>
      )}

      <div className={`relative grid gap-8 md:grid-cols-[16rem_1fr] md:gap-10 ${backdrop ? "-mt-24 sm:-mt-32" : "pt-6"}`}>
        {/* The poster clicked on the previous page lands here. */}
        <div className="detail-poster w-40 sm:w-52 md:w-64" style={{ viewTransitionName: "poster-hero" }}>
          <Poster path={movie.poster_path} title={movie.title} size="w500" />
        </div>

        <div className="detail-intro md:pt-24">
          <h1 className="font-marquee text-[clamp(2.5rem,7vw,4.5rem)] font-bold uppercase leading-[0.95] tracking-wide">
            {movie.title}
          </h1>
          {movie.original_title !== movie.title && (
            <p className="mt-2 text-haze">Título original: {movie.original_title}</p>
          )}
          <ul className="mt-3 flex flex-wrap gap-y-1 text-lg text-haze">
            {facts.map((fact, index) => (
              <li key={fact} className={index > 0 ? "ml-3 border-l border-white/25 pl-3" : ""}>
                {fact}
              </li>
            ))}
          </ul>

          {movie.vote_count > 0 && (
            <p className="mt-4 text-lg">
              <span className="font-marquee text-4xl font-bold text-bulb">{score(movie.vote_average)}</span>
              <span className="text-haze"> de 10, em {count(movie.vote_count)} votos no TMDB</span>
            </p>
          )}

          {movie.tagline && <p className="mt-5 text-xl italic">{movie.tagline}</p>}
          <p className="mt-3 max-w-[68ch] text-lg leading-relaxed">
            {movie.overview || "Este filme ainda não tem sinopse em português."}
          </p>

          {directors.length > 0 && (
            <p className="mt-4 text-haze">
              Direção: <span className="text-white">{directors.map((person) => person.name).join(", ")}</span>
            </p>
          )}
          {movie.release_date && (
            <p className="mt-1 text-haze">
              Estreia: <span className="text-white">{longDate(movie.release_date)}</span>
            </p>
          )}

          <div className="mt-7 flex flex-wrap gap-3">
            <WatchlistButton
              movie={{
                id: movie.id,
                title: movie.title,
                poster_path: movie.poster_path,
                year: year(movie.release_date),
              }}
            />
            {trailer && <TrailerButton videoKey={trailer.key} title={movie.title} />}
          </div>
        </div>
      </div>

      <div className="mt-14 space-y-14">
        {cast.length > 0 && (
          <Rail title="Elenco">
            {cast.map((person, index) => {
              const photo = image(person.profile_path, "w185");
              return (
                <li
                  key={`${person.id}-${person.character}`}
                  className="rail-item w-32 shrink-0 snap-start"
                  style={{ "--i": Math.min(index, 9) } as React.CSSProperties}
                >
                  {photo ? (
                    <img src={photo} alt="" loading="lazy" className="aspect-[2/3] w-full rounded-md bg-dusk object-cover" />
                  ) : (
                    <div className="flex aspect-[2/3] w-full items-center justify-center rounded-md bg-dusk font-marquee text-4xl text-haze" aria-hidden="true">
                      {person.name.charAt(0)}
                    </div>
                  )}
                  <p className="mt-2 font-semibold leading-snug">{person.name}</p>
                  {person.character && <p className="text-sm leading-snug text-haze">{person.character}</p>}
                </li>
              );
            })}
          </Rail>
        )}

        <section aria-labelledby="watch-title">
          <h2 id="watch-title" className="font-marquee text-3xl uppercase tracking-wide">
            Onde assistir no Brasil
          </h2>
          {brazil && hasProviders ? (
            <div className="mt-5 space-y-4">
              <Providers label="Por assinatura" providers={brazil.flatrate} />
              <Providers label="De graça" providers={brazil.free} />
              <Providers label="Com anúncios" providers={brazil.ads} />
              <Providers label="Para alugar" providers={brazil.rent} />
              <Providers label="Para comprar" providers={brazil.buy} />
              {brazil.link && (
                <a
                  href={brazil.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block font-medium underline decoration-white/40 underline-offset-4 hover:decoration-white"
                >
                  Abrir as opções no TMDB
                </a>
              )}
            </div>
          ) : (
            <p className="mt-3 text-haze">
              Ainda não há streaming, aluguel ou compra digital registrados para este filme no Brasil.
            </p>
          )}
        </section>

        <section aria-labelledby="review-title">
          <h2 id="review-title" className="font-marquee text-3xl uppercase tracking-wide">
            Sua avaliação
          </h2>
          <div className="mt-4">
            <ReviewForm movieId={movie.id} title={movie.title} />
          </div>
        </section>

        <PosterRail title="Quem viu também gostou" movies={(movie.recommendations?.results.slice(0, 14) ?? []).map((item) => toCard(item, genreNames))} />
      </div>
    </article>
  );
}

function Providers({ label, providers }: { label: string; providers?: Provider[] }) {
  if (!providers || providers.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <p className="w-36 text-haze">{label}</p>
      <ul className="flex flex-wrap gap-3">
        {providers.map((provider) => {
          const logo = image(provider.logo_path, "w92");
          return (
            <li key={provider.provider_id} className="flex items-center gap-2 rounded-md bg-dusk py-1.5 pl-1.5 pr-3">
              {logo && <img src={logo} alt="" loading="lazy" className="h-8 w-8 rounded" />}
              <span className="text-sm font-medium">{provider.provider_name}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

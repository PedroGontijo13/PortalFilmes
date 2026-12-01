import type { Metadata } from "next";
import PosterCard from "@/components/PosterCard";
import { toCard, type CardMovie } from "@/lib/cards";
import { getGenreNames, getPopular, searchMovies } from "@/lib/tmdb";

type Props = { searchParams: Promise<{ q?: string | string[] }> };

const readQuery = async (searchParams: Props["searchParams"]) => {
  const { q } = await searchParams;
  return (Array.isArray(q) ? q[0] : q ?? "").trim().slice(0, 100);
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const query = await readQuery(searchParams);
  return { title: query ? `Busca: ${query}` : "Buscar filmes", robots: { index: false } };
}

export default async function SearchPage({ searchParams }: Props) {
  const query = await readQuery(searchParams);
  const [found, genres] = await Promise.all([query ? searchMovies(query) : [], getGenreNames()]);
  const results = found.map((movie) => toCard(movie, genres));
  const suggestions =
    results.length === 0 ? (await getPopular()).slice(0, 12).map((movie) => toCard(movie, genres)) : [];

  return (
    <div className="pt-6">
      <h1 className="font-marquee text-4xl uppercase tracking-wide sm:text-5xl">
        {query ? `Resultados para “${query}”` : "Buscar filmes"}
      </h1>

      {query && results.length === 0 && (
        <p className="mt-4 max-w-[60ch] text-lg text-haze">
          Nenhum filme encontrado. Confira a grafia ou tente o título original.
        </p>
      )}
      {!query && (
        <p className="mt-4 text-lg text-haze">Digite o nome de um filme no campo de busca acima.</p>
      )}

      {results.length > 0 && <Grid movies={results} />}

      {suggestions.length > 0 && (
        <section className="mt-12">
          <h2 className="font-marquee text-3xl uppercase tracking-wide">Populares agora</h2>
          <Grid movies={suggestions} />
        </section>
      )}
    </div>
  );
}

function Grid({ movies }: { movies: CardMovie[] }) {
  return (
    <ul className="poster-grid mt-6 grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {movies.map((movie) => (
        <li key={movie.id}>
          <PosterCard movie={movie} />
        </li>
      ))}
    </ul>
  );
}

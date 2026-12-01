"use client";

import Link from "next/link";
import PosterCard from "@/components/PosterCard";
import { useWatchlist } from "@/lib/storage";

export default function WatchlistPage() {
  const { list, remove, ready } = useWatchlist();

  return (
    <div className="pt-6">
      <h1 className="font-marquee text-4xl uppercase tracking-wide sm:text-5xl">Minha lista</h1>

      {ready && list.length === 0 && (
        <div className="mt-4">
          <p className="max-w-[56ch] text-lg text-haze">
            Sua lista está vazia. Abra um filme e use “Adicionar à minha lista” para guardá-lo aqui.
          </p>
          <Link href="/" className="btn btn-bulb mt-6">
            Ver filmes em cartaz
          </Link>
        </div>
      )}

      {list.length > 0 && (
        <>
          <p className="mt-3 text-haze">
            {list.length} {list.length === 1 ? "filme guardado" : "filmes guardados"} neste navegador.
          </p>
          <ul className="poster-grid mt-6 grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {list.map((movie) => (
              <li key={movie.id}>
                <PosterCard movie={movie}>
                  <button
                    type="button"
                    onClick={() => remove(movie.id)}
                    className="mt-1 text-sm font-medium text-haze underline decoration-white/30 underline-offset-4 hover:text-white"
                    aria-label={`Remover ${movie.title} da minha lista`}
                  >
                    Remover
                  </button>
                </PosterCard>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

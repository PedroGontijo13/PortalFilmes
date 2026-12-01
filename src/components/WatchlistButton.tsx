"use client";

import { useWatchlist, type SavedMovie } from "@/lib/storage";

export default function WatchlistButton({ movie }: { movie: SavedMovie }) {
  const { has, add, remove, ready } = useWatchlist();
  const saved = ready && has(movie.id);

  return (
    <button
      type="button"
      className={saved ? "btn btn-outline" : "btn btn-bulb"}
      aria-pressed={saved}
      onClick={() => (saved ? remove(movie.id) : add(movie))}
    >
      {saved ? "Remover da minha lista" : "Adicionar à minha lista"}
    </button>
  );
}

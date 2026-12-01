import Link from "next/link";
import WatchlistLink from "./WatchlistLink";

export default function Header() {
  return (
    <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-5 py-5 sm:px-8">
      <Link href="/" className="font-marquee text-3xl font-black uppercase tracking-wide text-bulb">
        HyFilms
      </Link>

      <form action="/busca" role="search" className="order-last flex w-full gap-2 sm:order-none sm:ml-auto sm:w-auto">
        <input
          type="search"
          name="q"
          required
          placeholder="Buscar filme"
          aria-label="Buscar filme"
          className="h-11 min-w-0 flex-1 rounded-md border border-white/25 bg-dusk px-4 text-white placeholder:text-haze focus:border-bulb sm:w-64"
        />
        <button type="submit" className="btn btn-outline">
          Buscar
        </button>
      </form>

      <WatchlistLink />
    </header>
  );
}

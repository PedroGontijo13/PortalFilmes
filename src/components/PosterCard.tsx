/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { year } from "@/lib/format";

type Props = {
  movie: { id: number; title: string; poster_path: string | null; release_date?: string; year?: string };
  children?: React.ReactNode;
};

export function Poster({ path, title, size = "w342" }: { path: string | null; title: string; size?: "w342" | "w500" }) {
  if (!path) {
    return (
      <div className="flex aspect-[2/3] w-full items-center justify-center rounded-md bg-dusk p-3 text-center font-marquee text-xl uppercase leading-tight text-haze">
        {title}
      </div>
    );
  }
  return (
    <img
      src={`https://image.tmdb.org/t/p/${size}${path}`}
      alt={`Pôster de ${title}`}
      loading="lazy"
      decoding="async"
      className="aspect-[2/3] w-full rounded-md bg-dusk object-cover"
    />
  );
}

export default function PosterCard({ movie, children }: Props) {
  const released = movie.year ?? year(movie.release_date);
  return (
    <div>
      <Link href={`/filme/${movie.id}`} className="group block">
        <Poster path={movie.poster_path} title={movie.title} />
        <p className="mt-2 font-semibold leading-snug group-hover:underline group-hover:underline-offset-4">
          {movie.title}
        </p>
      </Link>
      {released && <p className="text-sm text-haze">{released}</p>}
      {children}
    </div>
  );
}

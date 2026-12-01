"use client";

import Link from "next/link";
import { useWatchlist } from "@/lib/storage";

export default function WatchlistLink() {
  const { list } = useWatchlist();
  return (
    <Link href="/lista" className="ml-auto font-semibold underline-offset-4 hover:underline sm:ml-0">
      Minha lista
      {list.length > 0 && (
        <span className="ml-2 rounded bg-bulb px-1.5 py-0.5 text-sm font-bold tabular-nums text-letter">
          {list.length}
        </span>
      )}
    </Link>
  );
}

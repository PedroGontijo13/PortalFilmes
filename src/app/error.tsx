"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="py-16">
      <h1 className="font-marquee text-5xl uppercase tracking-wide">Os filmes não carregaram</h1>
      <p className="mt-3 max-w-[52ch] text-lg text-haze">
        O catálogo de filmes não respondeu. Tente de novo em alguns instantes.
      </p>
      <button type="button" onClick={reset} className="btn btn-bulb mt-6">
        Tentar de novo
      </button>
    </div>
  );
}

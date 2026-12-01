import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16">
      <h1 className="font-marquee text-5xl uppercase tracking-wide">Sessão não encontrada</h1>
      <p className="mt-3 max-w-[52ch] text-lg text-haze">
        Esta página ou este filme não existe. O endereço pode estar errado.
      </p>
      <Link href="/" className="btn btn-bulb mt-6">
        Ver filmes em cartaz
      </Link>
    </div>
  );
}

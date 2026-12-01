import type { Metadata } from "next";
import { Albert_Sans, Big_Shoulders } from "next/font/google";
import Header from "@/components/Header";
import { TransitionSettler } from "@/components/TransitionLink";
import "./globals.css";

const marquee = Big_Shoulders({
  variable: "--font-marquee",
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: false,
});
const body = Albert_Sans({ variable: "--font-body", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: { default: "HyFilms: o que está em cartaz", template: "%s | HyFilms" },
  description:
    "Portal de filmes em português: o que está em cartaz no Brasil, populares, mais bem avaliados, elenco, trailer e onde assistir.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${marquee.variable} ${body.variable}`}>
      <body className="flex min-h-screen flex-col">
        <TransitionSettler />
        <Header />
        <main className="mx-auto w-full max-w-6xl flex-1 px-5 pb-16 sm:px-8">{children}</main>
        <footer className="mx-auto w-full max-w-6xl px-5 pb-10 sm:px-8">
          <div className="border-t border-white/15 pt-6 text-sm leading-relaxed text-haze">
            <p className="max-w-[70ch]">
              Este produto usa a API do TMDB, mas não é endossado nem certificado pelo TMDB. A
              disponibilidade em streaming vem da JustWatch.
            </p>
            <p className="mt-2">
              Feito por{" "}
              <a
                href="https://github.com/PedroGontijo13/PortalFilmes"
                className="font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                Pedro Gontijo
              </a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}

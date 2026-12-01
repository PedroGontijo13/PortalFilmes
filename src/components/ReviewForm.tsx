"use client";

import { useEffect, useState } from "react";
import { useReview } from "@/lib/storage";

const LABELS = ["", "Ruim", "Fraco", "Bom", "Muito bom", "Excelente"];
const LIMIT = 500;

export default function ReviewForm({ movieId, title }: { movieId: number; title: string }) {
  const { review, save, remove, ready } = useReview(movieId);
  const [stars, setStars] = useState(0);
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");

  // Show what was saved before (or what another tab just saved).
  useEffect(() => {
    setStars(review?.stars ?? 0);
    setText(review?.text ?? "");
  }, [review?.stars, review?.text, review?.at]);

  const unchanged = review !== null && review.stars === stars && review.text === text.trim();

  return (
    <form
      className="max-w-xl"
      onSubmit={(event) => {
        event.preventDefault();
        if (stars === 0) {
          setMessage("Escolha de 1 a 5 estrelas para salvar.");
          return;
        }
        setMessage(
          save(stars, text)
            ? "Avaliação salva neste navegador."
            : "O navegador não deixou gravar. A avaliação vale só até você fechar a aba."
        );
      }}
    >
      <fieldset>
        <legend className="text-haze">Quantas estrelas para {title}?</legend>
        <div className="mt-2 flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((value) => (
            <label key={value} className="cursor-pointer">
              <input
                type="radio"
                name="stars"
                value={value}
                checked={stars === value}
                onChange={() => {
                  setStars(value);
                  setMessage("");
                }}
                className="peer sr-only"
              />
              <svg
                viewBox="0 0 24 24"
                className={`h-10 w-10 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-bulb ${
                  value <= stars ? "fill-bulb text-bulb" : "fill-transparent text-haze"
                }`}
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z" />
              </svg>
              <span className="sr-only">
                {value} {value === 1 ? "estrela" : "estrelas"}: {LABELS[value]}
              </span>
            </label>
          ))}
          {stars > 0 && <span className="ml-3 font-semibold">{LABELS[stars]}</span>}
        </div>
      </fieldset>

      <label className="mt-5 block">
        <span className="text-haze">Comentário (opcional)</span>
        <textarea
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setMessage("");
          }}
          maxLength={LIMIT}
          rows={4}
          className="mt-2 w-full rounded-md border border-white/25 bg-dusk p-3 text-white placeholder:text-haze focus:border-bulb"
          placeholder="O que você achou do filme?"
        />
      </label>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="submit" className="btn btn-bulb disabled:cursor-default disabled:opacity-50" disabled={!ready || unchanged}>
          Salvar avaliação
        </button>
        {review && (
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              remove();
              setMessage("Avaliação apagada.");
            }}
          >
            Apagar avaliação
          </button>
        )}
        <p className="text-sm text-haze" role="status">
          {message}
        </p>
      </div>
    </form>
  );
}

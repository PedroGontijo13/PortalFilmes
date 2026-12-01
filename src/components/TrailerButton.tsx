"use client";

import { useRef, useState } from "react";

/** Plays the trailer in a dialog on the page instead of sending the visitor away. */
export default function TrailerButton({ videoKey, title }: { videoKey: string; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  const show = () => {
    setOpen(true);
    dialog.current?.showModal();
    // Enter or Space right after opening closes the player, not a link.
    close.current?.focus();
  };

  return (
    <>
      <button type="button" className="btn btn-outline" onClick={show}>
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M7 4.5v15l13-7.5z" />
        </svg>
        Assistir ao trailer
      </button>

      <dialog
        ref={dialog}
        className="trailer"
        aria-label={`Trailer de ${title}`}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          // Only the backdrop is the dialog element itself: its content is
          // wrapped in .trailer__body, which fills the whole box.
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="trailer__body">
        <div className="trailer__frame">
          {open && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoKey)}?autoplay=1&rel=0`}
              title={`Trailer de ${title}`}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          )}
        </div>
        <form method="dialog" className="mt-3 flex items-center justify-between gap-4">
          <a
            href={`https://www.youtube.com/watch?v=${encodeURIComponent(videoKey)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-haze underline underline-offset-4 hover:text-white"
          >
            Abrir no YouTube
          </a>
          <button ref={close} type="submit" className="btn btn-bulb">
            Fechar trailer
          </button>
        </form>
        </div>
      </dialog>
    </>
  );
}

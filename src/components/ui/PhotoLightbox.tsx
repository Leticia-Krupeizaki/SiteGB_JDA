'use client';

import Image, { type StaticImageData } from 'next/image';
import { useEffect, useRef } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from '@/components/ui/icons';

export type LightboxPhoto = { src: StaticImageData; alt: string; label?: string };

const arrow =
  'focus-ring absolute top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center bg-gb-ink/80 text-gb-white transition-colors hover:bg-gb-red';

/**
 * Galeria em tela cheia num <dialog> nativo (prende o foco e fecha com Esc).
 * Setas do teclado ou botões passam as fotos; clique fora da foto fecha.
 * `index` null = fechada.
 */
export function PhotoLightbox({
  photos,
  index,
  onChange,
}: {
  photos: LightboxPhoto[];
  index: number | null;
  onChange: (index: number | null) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = index !== null;

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  const step = (delta: number) => {
    if (index === null) return;
    onChange((index + delta + photos.length) % photos.length);
  };

  const photo = index === null ? null : photos[index];

  return (
    <dialog
      ref={dialog}
      aria-label="Fotos ampliadas"
      onClose={() => onChange(null)}
      onClick={(event) => {
        if (event.target === dialog.current) onChange(null);
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') step(-1);
        if (event.key === 'ArrowRight') step(1);
      }}
      className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-gb-ink/95"
    >
      {photo && index !== null && (
        <figure>
          <div className="relative">
            <Image
              key={index}
              src={photo.src}
              alt={photo.alt}
              sizes="100vw"
              className="h-auto max-h-[82vh] w-auto max-w-[min(94vw,100rem)]"
            />
            <button
              type="button"
              onClick={() => onChange(null)}
              className="focus-ring absolute top-3 right-3 inline-flex min-h-11 items-center gap-1 bg-gb-ink px-4 font-display font-semibold text-gb-white uppercase"
            >
              <CloseIcon className="h-4 w-4" /> Fechar
            </button>
            {photos.length > 1 && (
              <>
                <button type="button" onClick={() => step(-1)} aria-label="Foto anterior" className={`${arrow} left-2 sm:left-3`}>
                  <ChevronLeftIcon className="h-6 w-6" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Próxima foto" className={`${arrow} right-2 sm:right-3`}>
                  <ChevronRightIcon className="h-6 w-6" />
                </button>
              </>
            )}
          </div>
          <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-gb-white">
            <span className="font-display text-xl font-bold uppercase">{photo.label}</span>
            <span className="font-display text-sm text-gb-line" aria-live="polite">
              {index + 1} / {photos.length}
            </span>
          </figcaption>
        </figure>
      )}
    </dialog>
  );
}

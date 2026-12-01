'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/icons';
import { PhotoLightbox } from '@/components/ui/PhotoLightbox';
import type { StructurePhoto } from '@/data/structure-photos';

const arrow =
  'focus-ring absolute top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center bg-gb-ink/75 text-gb-white transition-colors hover:bg-gb-red';

/**
 * Vitrine da seção "Estrutura": uma foto grande em destaque, com setas, e as miniaturas
 * logo abaixo para escolher o espaço. Clicar na foto grande abre em tela cheia.
 */
export function StructureShowcase({ photos }: { photos: StructurePhoto[] }) {
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const photo = photos[current];
  const step = (delta: number) => setCurrent((current + delta + photos.length) % photos.length);

  return (
    <>
      <div className="relative aspect-[4/3] overflow-hidden bg-gb-ink sm:aspect-[16/9]">
        <button
          type="button"
          onClick={() => setOpen(current)}
          aria-label={`Ampliar foto: ${photo.label}`}
          className="focus-ring group absolute inset-0 cursor-zoom-in"
        >
          {photos.map((p, i) => (
            <Image
              key={p.src.src}
              src={p.src}
              alt={i === current ? p.alt : ''}
              aria-hidden={i !== current}
              sizes="(min-width: 1280px) 1200px, 100vw"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out ${i === current ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
          <span aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(0_0_0/0.75),transparent_45%)]" />
        </button>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 text-gb-white sm:p-8">
          <p className="flex items-center gap-3 font-display text-2xl font-bold uppercase sm:text-4xl" aria-live="polite">
            <span aria-hidden className="h-6 w-1.5 bg-gb-red sm:h-8" />
            {photo.label}
          </p>
          <p className="font-display text-sm text-gb-line sm:text-base">
            {String(current + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
          </p>
        </div>
        <button type="button" onClick={() => step(-1)} aria-label="Foto anterior" className={`${arrow} left-3`}>
          <ChevronLeftIcon className="h-6 w-6" />
        </button>
        <button type="button" onClick={() => step(1)} aria-label="Próxima foto" className={`${arrow} right-3`}>
          <ChevronRightIcon className="h-6 w-6" />
        </button>
      </div>

      <ul className="-mx-1 mt-2 flex snap-x gap-2 overflow-x-auto p-1 sm:grid sm:grid-cols-8 sm:overflow-visible">
        {photos.map((p, i) => (
          <li key={p.src.src} className="w-24 shrink-0 snap-start sm:w-auto">
            <button
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={`Ver foto: ${p.label}`}
              aria-current={i === current}
              className={`focus-ring relative block aspect-[4/3] w-full overflow-hidden transition ${
                i === current ? 'outline-3 outline-offset-2 outline-gb-red' : 'opacity-60 hover:opacity-100'
              }`}
            >
              <Image src={p.src} alt="" sizes="(min-width: 640px) 12vw, 96px" className="h-full w-full object-cover" />
            </button>
          </li>
        ))}
      </ul>
      <PhotoLightbox photos={photos} index={open} onChange={setOpen} />
    </>
  );
}

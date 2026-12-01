'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/icons';
import { PhotoLightbox } from '@/components/ui/PhotoLightbox';
import type { StructurePhoto } from '@/data/structure-photos';

const arrow =
  'focus-ring absolute top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center bg-gb-ink/75 text-gb-white transition-colors hover:bg-gb-red';

/** Tempo de cada foto na troca automática. */
const INTERVAL_MS = 5000;

/**
 * Vitrine da seção "Estrutura": uma foto grande em destaque, com setas, e as miniaturas
 * logo abaixo para escolher o espaço. Clicar na foto grande abre em tela cheia.
 * As fotos passam sozinhas a partir do momento em que a vitrine aparece na tela, com
 * troca suave: a nova foto surge por cima da anterior (que fica parada embaixo) e
 * aproxima devagar. A troca pausa fora da tela, com a galeria em tela cheia aberta,
 * enquanto quem navega pelo teclado está nos botões da vitrine e para quem pede menos
 * movimento. Clicar numa seta ou miniatura não pausa: só reinicia a contagem.
 */
export function StructureShowcase({ photos }: { photos: StructurePhoto[] }) {
  const [{ current, previous }, setSlide] = useState({ current: 0, previous: -1 });
  const [open, setOpen] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const photo = photos[current];
  const go = (next: number) => {
    if (next !== current) setSlide({ current: next, previous: current });
  };
  const step = (delta: number) => go((current + delta + photos.length) % photos.length);

  // Só troca enquanto a vitrine está na tela (começa quando a pessoa chega à seção).
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(query.matches);
    const update = () => setReducedMotion(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!visible || paused || reducedMotion || open !== null || photos.length < 2) return;
    const timer = window.setTimeout(() => setSlide((s) => ({ current: (s.current + 1) % photos.length, previous: s.current })), INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [current, visible, paused, reducedMotion, open, photos.length]);

  return (
    <div
      ref={root}
      // Pausa só para o foco do teclado (:focus-visible); o clique do mouse também foca o
      // botão e, se pausasse, a troca ficaria parada até clicar fora da vitrine.
      onFocus={(event) => setPaused(event.target.matches(':focus-visible'))}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
    >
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
              className={`absolute inset-0 h-full w-full object-cover transition-[opacity,scale] [transition-duration:1600ms,8000ms] [transition-timing-function:ease-in-out,linear] motion-reduce:scale-100 ${
                i === current ? 'z-10 scale-[1.06] opacity-100' : i === previous ? 'z-0 scale-[1.06] opacity-100' : 'z-0 scale-100 opacity-0'
              }`}
            />
          ))}
          <span aria-hidden className="absolute inset-0 z-10 bg-[linear-gradient(to_top,rgb(0_0_0/0.75),transparent_45%)]" />
        </button>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 p-4 text-gb-white sm:p-8">
          <p className="flex items-center gap-3 font-display text-2xl font-bold uppercase sm:text-4xl" aria-live={paused ? 'polite' : 'off'}>
            <span aria-hidden className="h-6 w-1.5 bg-gb-red sm:h-8" />
            {photo.label}
          </p>
          <p className="font-display text-sm text-gb-line sm:text-base">
            {String(current + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
          </p>
        </div>
        <button type="button" onClick={() => step(-1)} aria-label="Foto anterior" className={`${arrow} left-3 z-20`}>
          <ChevronLeftIcon className="h-6 w-6" />
        </button>
        <button type="button" onClick={() => step(1)} aria-label="Próxima foto" className={`${arrow} right-3 z-20`}>
          <ChevronRightIcon className="h-6 w-6" />
        </button>
      </div>

      <ul className="-mx-1 mt-2 flex snap-x gap-2 overflow-x-auto p-1 sm:grid sm:grid-cols-8 sm:overflow-visible">
        {photos.map((p, i) => (
          <li key={p.src.src} className="w-24 shrink-0 snap-start sm:w-auto">
            <button
              type="button"
              onClick={() => go(i)}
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
    </div>
  );
}

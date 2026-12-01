'use client';

import Image from 'next/image';
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from '@/components/ui/icons';
import type { MuralPost } from '@/types/mural';
import { muralAlt } from './MuralPhoto';

const iconButton =
  'focus-ring absolute z-10 grid h-14 w-14 place-items-center text-gb-white drop-shadow-[0_1px_3px_rgb(0_0_0/0.8)] transition-transform hover:scale-125';

type Props = {
  posts: MuralPost[];
  /** Foto aberta; null = fechado. */
  index: number | null;
  onClose: () => void;
  onNavigate: (delta: number) => void;
};

/**
 * Foto ampliada do mural em faixa deslizante: as fotos ficam lado a lado, cada uma no
 * seu formato; a aberta fica grande no centro e as vizinhas menores e escurecidas
 * nas laterais. Passar a foto desliza a faixa inteira, suave. Embaixo, uma linha
 * vermelha mostra o andamento (como no carrossel do topo). Sem textos à vista.
 * <dialog> nativo: prende o foco, fecha com Esc, no "X" ou clicando fora; setas do
 * teclado ou arrastar com o dedo passam as fotos. Sem animação para quem pede menos movimento.
 */
export function PhotoLightbox({ posts, index, onClose, onNavigate }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const slides = useRef<(HTMLDivElement | null)[]>([]);
  const swipeStart = useRef<number | null>(null);
  const [offset, setOffset] = useState(0);
  // Ao abrir, a faixa já aparece na foto certa (sem deslizar desde a primeira).
  const [animate, setAnimate] = useState(false);
  const open = index !== null;
  const total = posts.length;
  const current = index ?? 0;

  // Abre a janela antes de medir a faixa (fechada, ela não tem tamanho).
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    if (!open) setAnimate(false);
  }, [open]);

  // Centraliza a foto aberta: mede a posição dela na faixa.
  const center = useCallback(() => {
    const box = viewport.current;
    const slide = slides.current[current];
    if (!box || !slide) return;
    setOffset(box.clientWidth / 2 - (slide.offsetLeft + slide.offsetWidth / 2));
  }, [current]);

  useLayoutEffect(() => {
    if (!open) return;
    center();
    const id = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(id);
  }, [open, center]);

  useEffect(() => {
    if (!open) return;
    window.addEventListener('resize', center);
    return () => window.removeEventListener('resize', center);
  }, [open, center]);

  return (
    <dialog
      ref={ref}
      aria-label="Foto ampliada"
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') onNavigate(1);
        if (event.key === 'ArrowLeft') onNavigate(-1);
      }}
      onClick={(event) => {
        if (event.target === ref.current) onClose();
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-transparent p-0 backdrop:bg-gb-ink/95"
    >
      {open && (
        <div
          ref={viewport}
          className="relative flex h-full touch-pan-y items-center select-none"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          onPointerDown={(event) => {
            swipeStart.current = event.clientX;
          }}
          onPointerUp={(event) => {
            if (swipeStart.current === null) return;
            const dx = event.clientX - swipeStart.current;
            swipeStart.current = null;
            if (Math.abs(dx) > 50) onNavigate(dx < 0 ? 1 : -1);
          }}
        >
          <div
            className={`flex items-center gap-6 ${animate ? 'transition-transform duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] motion-reduce:transition-none' : ''}`}
            style={{ transform: `translateX(${offset}px)` }}
            onClick={(event) => {
              if (event.target === event.currentTarget) onClose();
            }}
          >
            {posts.map((post, i) => {
              const isCurrent = i === current;
              // Só as fotos perto da aberta são carregadas; as outras guardam o espaço.
              const near = Math.abs(i - current) <= 2;
              const ratio = post.width / post.height;
              const style = {
                width: `min(calc(78dvh * ${ratio}), 86vw)`,
                aspectRatio: `${post.width} / ${post.height}`,
              } as CSSProperties;
              return (
                <div
                  key={post.id}
                  ref={(el) => {
                    slides.current[i] = el;
                  }}
                  aria-hidden={!isCurrent}
                  onClick={() => !isCurrent && onNavigate(i - current)}
                  className={`relative shrink-0 bg-gb-ink transition-[opacity,scale] duration-700 ${
                    isCurrent ? 'scale-100 opacity-100 shadow-2xl' : 'scale-[0.82] cursor-pointer opacity-30 hover:opacity-50'
                  }`}
                  style={style}
                >
                  {near && (
                    <Image
                      src={post.imageUrl}
                      alt={isCurrent ? muralAlt(post) : ''}
                      fill
                      sizes="86vw"
                      unoptimized
                      draggable={false}
                      className="object-cover"
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Andamento: linha fina com o trecho vermelho na posição da foto aberta. */}
          {total > 1 && (
            <div aria-hidden className="absolute bottom-6 left-1/2 h-0.5 w-40 -translate-x-1/2 bg-gb-white/20">
              <div
                className="h-full bg-gb-red transition-[width] duration-700 motion-reduce:transition-none"
                style={{ width: `${((current + 1) / total) * 100}%` }}
              />
            </div>
          )}

          <p className="sr-only" aria-live="polite">
            Foto {current + 1} de {total}
          </p>
          <button type="button" onClick={onClose} aria-label="Fechar" className={`${iconButton} top-3 right-3`}>
            <CloseIcon className="h-8 w-8" strokeWidth={2.5} />
          </button>
          {total > 1 && (
            <>
              <button type="button" onClick={() => onNavigate(-1)} aria-label="Foto anterior" className={`${iconButton} top-1/2 left-2 -translate-y-1/2 sm:left-6`}>
                <ChevronLeftIcon className="h-11 w-11" strokeWidth={2.5} />
              </button>
              <button type="button" onClick={() => onNavigate(1)} aria-label="Próxima foto" className={`${iconButton} top-1/2 right-2 -translate-y-1/2 sm:right-6`}>
                <ChevronRightIcon className="h-11 w-11" strokeWidth={2.5} />
              </button>
            </>
          )}
        </div>
      )}
    </dialog>
  );
}

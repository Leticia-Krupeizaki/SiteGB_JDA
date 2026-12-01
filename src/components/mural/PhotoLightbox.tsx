'use client';

import { useEffect, useRef } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from '@/components/ui/icons';
import type { MuralPost } from '@/types/mural';
import { MuralPhoto } from './MuralPhoto';

const iconButton =
  'focus-ring absolute grid h-14 w-14 place-items-center text-gb-white drop-shadow-[0_1px_3px_rgb(0_0_0/0.8)] transition-transform hover:scale-125';

type Props = {
  post: MuralPost | null;
  index: number;
  total: number;
  onClose: () => void;
  onNavigate: (delta: number) => void;
};

/**
 * Lightbox com <dialog> nativo: prende o foco, fecha com Esc e devolve o foco
 * ao item que o abriu. Setas do teclado navegam entre as fotos.
 */
export function PhotoLightbox({ post, index, total, onClose, onNavigate }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (post && !dialog.open) dialog.showModal();
    if (!post && dialog.open) dialog.close();
  }, [post]);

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
      className="m-auto w-[min(56rem,calc(100vw-2rem))] bg-transparent p-0 backdrop:bg-gb-ink/90"
    >
      {post && (
        // Só a foto (pedido do cliente, 01/12/2026): setas nas laterais e "X" no canto, sem
        // texto à vista. Os nomes dos botões e a posição ficam para leitores de tela.
        <div className="relative flex max-h-[85vh] justify-center bg-gb-ink">
          <div className="w-full" style={{ maxWidth: `calc(85vh * ${post.width / post.height})` }}>
            <MuralPhoto post={post} sizes="(min-width: 56rem) 56rem, 100vw" />
          </div>
          <p className="sr-only" aria-live="polite">
            Foto {index + 1} de {total}
          </p>
          <button type="button" onClick={onClose} aria-label="Fechar" className={`${iconButton} top-3 right-3`}>
            <CloseIcon className="h-8 w-8" strokeWidth={2.5} />
          </button>
          {total > 1 && (
            <>
              <button type="button" onClick={() => onNavigate(-1)} aria-label="Foto anterior" className={`${iconButton} top-1/2 left-3 -translate-y-1/2`}>
                <ChevronLeftIcon className="h-11 w-11" strokeWidth={2.5} />
              </button>
              <button type="button" onClick={() => onNavigate(1)} aria-label="Próxima foto" className={`${iconButton} top-1/2 right-3 -translate-y-1/2`}>
                <ChevronRightIcon className="h-11 w-11" strokeWidth={2.5} />
              </button>
            </>
          )}
        </div>
      )}
    </dialog>
  );
}

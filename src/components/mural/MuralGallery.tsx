'use client';

import { useState } from 'react';
import { categoryLabel, muralCategories, showMuralCategoryFilter } from '@/data/mural';
import type { MuralCategory, MuralPost } from '@/types/mural';
import { MuralPhoto } from './MuralPhoto';
import { PhotoLightbox } from './PhotoLightbox';

type Filter = MuralCategory | 'TODAS';

/** Altura relativa de uma foto na coluna (0.03 ≈ espaço entre as fotos). */
const tileHeight = (post: MuralPost) => post.height / post.width + 0.03;

/**
 * Distribui as fotos em colunas na ordem da lista: cada foto vai para a coluna mais
 * curta naquele momento (pela proporção altura/largura). Assim a leitura segue da
 * esquerda para a direita e as colunas terminam com alturas parecidas. Nas últimas
 * fotos, testa todas as combinações e fica com a que deixa o fim mais nivelado.
 */
function toColumns(posts: MuralPost[], count: number): { post: MuralPost; index: number }[][] {
  const columns = Array.from({ length: count }, () => [] as { post: MuralPost; index: number }[]);
  const heights = new Array<number>(count).fill(0);
  const tail = Math.min(posts.length, count === 2 ? 10 : 7); // 2^10 ou 3^7 combinações
  const head = posts.length - tail;

  posts.slice(0, head).forEach((post, index) => {
    const shortest = heights.indexOf(Math.min(...heights));
    columns[shortest].push({ post, index });
    heights[shortest] += tileHeight(post);
  });

  let best: number[] = [];
  let bestSpread = Infinity;
  const choice = new Array<number>(tail).fill(0);
  for (let combo = 0; combo < count ** tail; combo++) {
    const h = [...heights];
    for (let k = 0, rest = combo; k < tail; k++, rest = Math.floor(rest / count)) {
      choice[k] = rest % count;
      h[choice[k]] += tileHeight(posts[head + k]);
    }
    const spread = Math.max(...h) - Math.min(...h);
    if (spread < bestSpread - 1e-9) {
      bestSpread = spread;
      best = [...choice];
    }
  }
  best.forEach((column, k) => columns[column].push({ post: posts[head + k], index: head + k }));
  return columns;
}

function Masonry({
  posts,
  columns,
  className,
  sizes,
  onOpen,
}: {
  posts: MuralPost[];
  columns: number;
  className: string;
  sizes: string;
  onOpen: (index: number) => void;
}) {
  return (
    <div className={`items-start gap-3 ${className}`}>
      {toColumns(posts, columns).map((column, c) => (
        <ul key={c} className="flex min-w-0 flex-1 flex-col gap-3">
          {column.map(({ post, index }) => (
            <li key={post.id}>
              <button
                type="button"
                onClick={() => onOpen(index)}
                className="focus-ring block w-full transition-opacity hover:opacity-90"
                aria-label={`Ampliar foto de ${categoryLabel[post.category]}${post.caption ? `: ${post.caption}` : ''}`}
              >
                <MuralPhoto post={post} sizes={sizes} priority={index < columns} />
              </button>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

/**
 * Galeria do mural com foto ampliada. As fotos vêm de src/data/mural.ts. O filtro por
 * categoria está desligado (`showMuralCategoryFilter`, no mesmo arquivo).
 */
export function MuralGallery({ posts: allPosts }: { posts: MuralPost[] }) {
  const [category, setCategory] = useState<Filter>('TODAS');
  const [open, setOpen] = useState<number | null>(null);
  const posts = category === 'TODAS' ? allPosts : allPosts.filter((post) => post.category === category);

  const select = (next: Filter) => {
    setCategory(next);
    setOpen(null);
  };

  const options = [{ id: 'TODAS' as const, label: 'Todas' }, ...muralCategories];

  return (
    <div>
      {showMuralCategoryFilter && (
        <div role="group" aria-label="Filtrar por categoria" className="mb-8 flex flex-wrap gap-2">
          {options.map((option) => {
            const pressed = option.id === category;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={pressed}
                onClick={() => select(option.id)}
                className={`focus-ring min-h-11 border-2 px-4 font-display text-lg font-semibold uppercase transition-colors ${
                  pressed ? 'border-gb-ink bg-gb-ink text-gb-white' : 'border-gb-line bg-gb-white text-gb-ink hover:border-gb-ink'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      )}

      <div aria-live="polite" className="sr-only">
        {`${posts.length} ${posts.length === 1 ? 'foto' : 'fotos'} exibidas.`}
      </div>

      {posts.length > 0 ? (
        <>
          {/* 2 colunas no celular, 3 a partir do sm. Só uma das duas aparece (CSS). */}
          <Masonry posts={posts} columns={2} className="flex sm:hidden" sizes="50vw" onOpen={setOpen} />
          <Masonry posts={posts} columns={3} className="hidden sm:flex" sizes="(min-width: 1152px) 360px, 33vw" onOpen={setOpen} />
        </>
      ) : (
        <div className="border border-dashed border-gb-mute/40 bg-gb-white p-8 text-center">
          <p className="font-display text-2xl font-bold uppercase">{category === 'TODAS' ? 'O mural ainda está vazio' : 'Nenhuma foto nesta categoria'}</p>
          <p className="mt-2 text-gb-mute">Novas fotos dos treinos, graduações e eventos aparecem aqui em breve.</p>
        </div>
      )}

      <PhotoLightbox
        posts={posts}
        index={open !== null && posts[open] ? open : null}
        onClose={() => setOpen(null)}
        onNavigate={(delta) => setOpen((i) => (i === null ? i : (i + delta + posts.length) % posts.length))}
      />
    </div>
  );
}

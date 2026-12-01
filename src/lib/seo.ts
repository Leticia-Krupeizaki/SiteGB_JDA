import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Metadata } from 'next';
import { site } from '@/config/site';

/**
 * Imagem do cartão de compartilhamento: a mesma de src/app/opengraph-image.png
 * (logo da unidade, 1200x630), com o texto alternativo de opengraph-image.alt.txt.
 * Precisa ser repetida aqui: quando a página define o próprio `openGraph`, o Next
 * deixa de aplicar a imagem padrão do layout e o cartão sairia sem a logo.
 */
const shareImage = {
  url: '/opengraph-image.png',
  width: 1200,
  height: 630,
  type: 'image/png',
  alt: readFileSync(join(process.cwd(), 'src/app/opengraph-image.alt.txt'), 'utf8').trim(),
};

/**
 * Metadados de uma página interna: título e descrição para o Google e o mesmo
 * título, descrição e endereço no cartão de compartilhamento (WhatsApp, Instagram,
 * Facebook). Sem isto, o cartão de toda página repetiria o da página inicial.
 *
 * Boas práticas: título até ~35 caracteres (o nome da escola entra depois, pelo
 * modelo do layout) e descrição entre 120 e 160 caracteres, com as palavras que
 * as pessoas buscam (Jiu-Jitsu, Curitiba, Jardim das Américas, infantil...).
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const fullTitle = `${title} | ${site.shortName}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      siteName: site.name,
      url: path,
      title: fullTitle,
      description,
      images: [shareImage],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [shareImage] },
  };
}

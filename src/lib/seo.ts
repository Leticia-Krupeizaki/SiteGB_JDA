import type { Metadata } from 'next';
import { site } from '@/config/site';

/**
 * Metadados de uma página interna: título e descrição para o Google e o mesmo
 * título, descrição e endereço no cartão de compartilhamento (WhatsApp, Instagram,
 * Facebook). Sem isto, o cartão de toda página repetiria o da página inicial.
 * A imagem do cartão vem de src/app/opengraph-image.png (vale para todas).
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
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description },
  };
}

import { Belt } from '@/components/ui/Belt';
import { Container } from '@/components/ui/Container';
import { SitePhoto } from '@/components/ui/SitePhoto';
import { getSiteImages } from '@/lib/content/site-images';

/**
 * Topo das páginas internas, no clima do topo antigo da página inicial: fundo em
 * degradê do azul GB para o preto, brilho vermelho atrás da logo e a logo da escola
 * à direita, quase inteira (o nome "Jardim das Américas" aparece), sumindo em
 * degradê para a esquerda.
 */
export function PageHeader({ title, description }: { title: string; description?: string }) {
  const logo = getSiteImages()['marca-logo-escola'];

  return (
    <section className="relative isolate overflow-hidden bg-gb-ink text-gb-white">
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[radial-gradient(40%_90%_at_85%_60%,rgb(225_37_27/0.35),transparent_70%),linear-gradient(to_right,#11286d_0%,#0b1a47_45%,#000_100%)]"
      />
      {logo && (
        <SitePhoto
          image={{ ...logo, alt: '' }}
          priority
          sizes="(min-width: 1024px) 384px, (min-width: 640px) 320px, 240px"
          className="animate-hero-logo absolute -right-12 bottom-5 -z-10 h-auto w-60 [--hero-logo-opacity:0.3] [mask-image:linear-gradient(to_left,#000_55%,transparent_100%)] sm:right-0 sm:w-80 sm:[--hero-logo-opacity:0.6] lg:right-[6%] lg:w-96"
        />
      )}
      <Container className="py-10 sm:py-20">
        <h1 className="font-display text-5xl leading-none font-bold uppercase sm:text-7xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-lg text-gb-line">{description}</p>}
      </Container>
      <Belt />
    </section>
  );
}

import type { Metadata } from 'next';
import { LegacySection } from '@/components/about/LegacySection';
import { StructureShowcase } from '@/components/about/StructureShowcase';
import { ContactCTA } from '@/components/home/ContactCTA';
import { PageHeader } from '@/components/layout/PageHeader';
import { Container } from '@/components/ui/Container';
import { PhotoPlaceholder } from '@/components/ui/PhotoPlaceholder';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SitePhoto } from '@/components/ui/SitePhoto';
import { site } from '@/config/site';
import { benefits } from '@/data/benefits';
import { history } from '@/data/history';
import { structurePhotos, structureText } from '@/data/structure-photos';
import { getSiteImages } from '@/lib/content/site-images';

export const metadata: Metadata = {
  title: 'A Academia',
  description: `Conheça a ${site.name}, unidade de Jiu-Jitsu em Curitiba–PR.`,
  alternates: { canonical: '/sobre' },
};

/** Trechos entre *asteriscos* no texto do cliente viram itálico (destaques do original). */
function Emphasis({ text }: { text: string }) {
  return text.split('*').map((part, i) => (i % 2 === 1 ? <em key={i}>{part}</em> : part));
}

export default async function SobrePage() {
  const images = await getSiteImages();
  const historyPhoto = images['sobre-historia'];

  return (
    <>
      <PageHeader title="A academia" description={`${site.name}, Curitiba–PR.`} />

      <section aria-labelledby="nossa-historia" className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
          {/* Foto: acima do texto no celular; ao lado (fixa durante a leitura) no computador. */}
          <figure className="lg:sticky lg:top-28 lg:self-start">
            {historyPhoto ? (
              <SitePhoto
                image={historyPhoto}
                sizes="(min-width: 1024px) 40vw, 100vw"
                blur
                // Hover elevation: a foto sobe um pouco e ganha sombra (sem movimento para quem prefere menos animação).
                className="h-auto w-full shadow-md transition duration-300 ease-out hover:-translate-y-2 hover:shadow-2xl motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              />
            ) : (
              <PhotoPlaceholder label="Foto do fundador com os filhos a definir" className="aspect-[4/5] w-full" />
            )}
            <figcaption className="mt-3 text-sm text-gb-mute">{history.photoCaption}</figcaption>
          </figure>

          <div>
            <h2 id="nossa-historia" className="font-display text-4xl font-bold uppercase sm:text-5xl">
              Nossa história
            </h2>
            <p className="mt-4 font-display text-2xl font-bold uppercase text-gb-red sm:text-3xl">{history.lead}</p>
            <div className="mt-8 space-y-5 text-lg leading-relaxed">
              {history.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>
                  <Emphasis text={paragraph} />
                </p>
              ))}
            </div>

            <blockquote className="my-10 border-y-2 border-gb-ink py-6 font-display text-2xl font-bold uppercase leading-snug text-balance sm:text-3xl">
              {history.quote}
            </blockquote>

            <div className="space-y-4 border-l-4 border-gb-red pl-5 text-lg leading-relaxed">
              {history.invitation.map((sentence) => (
                <p key={sentence.slice(0, 32)} className="last:text-xl">
                  <Emphasis text={sentence} />
                </p>
              ))}
            </div>

            <p className="mt-10 font-display text-xl font-bold uppercase text-gb-navy text-balance">{history.tagline}</p>
            <p className="mt-3 text-sm text-gb-mute">{history.signature}</p>
          </div>
        </Container>
      </section>

      <section className="border-t border-gb-line py-16 sm:py-20">
        <Container>
          {/* Texto e fotos do espaço: src/data/structure-photos.ts. */}
          <div id="estrutura-texto" className="grid gap-6 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <div>
              <h2 className="font-display text-4xl font-bold uppercase sm:text-5xl">Estrutura</h2>
              <p className="mt-4 font-display text-2xl font-bold text-balance text-gb-red uppercase sm:text-3xl">{structureText.lead}</p>
            </div>
            <div className="space-y-4 text-lg leading-relaxed lg:pt-2">
              {structureText.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="mt-10">
            <StructureShowcase photos={structurePhotos} />
          </div>
        </Container>
      </section>

      <LegacySection />

      <section className="bg-gb-line/60 py-16 sm:py-20">
        <Container>
          <SectionHeading title="O que se treina além da técnica" />
          <dl className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="border-t border-gb-ink/20 py-4">
                <dt className="font-display text-2xl font-bold uppercase text-gb-navy">{benefit.title}</dt>
                <dd className="mt-1 text-gb-mute">{benefit.description}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}

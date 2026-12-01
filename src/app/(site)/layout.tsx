import type { ReactNode } from 'react';
import { TodayPopup } from '@/components/home/TodayPopup';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { SkipLink } from '@/components/layout/SkipLink';
import { WhatsAppFloatingButton } from '@/components/layout/WhatsAppFloatingButton';
import { contact, maps, site, siteUrl } from '@/config/site';

/**
 * Dados estruturados (schema.org), para o Google entender a escola nas buscas locais:
 * nome, endereço, contato, logo, imagem, a ligação com a rede Gracie Barra e o site.
 * Só constantes do site (sem texto de visitante). Horário de funcionamento e
 * coordenadas entram aqui quando o cliente confirmar.
 */
const localBusiness = {
  '@context': 'https://schema.org',
  '@type': ['SportsActivityLocation', 'ExerciseGym'],
  '@id': `${siteUrl}/#escola`,
  name: site.name,
  alternateName: [site.shortName, 'GB Jardim das Américas'],
  description: `Escola oficial Gracie Barra de Jiu-Jitsu e defesa pessoal no ${site.neighborhood}, em ${site.city}–${site.state}, certificada Premium. Aulas para crianças, adultos e mulheres.`,
  url: siteUrl,
  logo: `${siteUrl}/icon.png`,
  image: `${siteUrl}/opengraph-image.png`,
  telephone: contact.phoneE164,
  email: contact.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.city,
    addressRegion: site.state,
    postalCode: site.address.postalCode,
    addressCountry: 'BR',
  },
  areaServed: { '@type': 'City', name: `${site.city}, ${site.state}` },
  parentOrganization: { '@type': 'SportsOrganization', name: 'Gracie Barra', url: 'https://graciebarra.com' },
  hasMap: maps.profileUrl,
  sameAs: Object.values(site.social),
};

/** O site em si (nome e idioma), ligado à escola. */
const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}/#site`,
  name: site.name,
  url: siteUrl,
  inLanguage: 'pt-BR',
  publisher: { '@id': `${siteUrl}/#escola` },
};

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([localBusiness, website]) }} />
      <SkipLink />
      <Header />
      <main id="conteudo" tabIndex={-1} className="focus:outline-none">
        {children}
      </main>
      <Footer />
      <WhatsAppFloatingButton />
      <TodayPopup />
    </>
  );
}

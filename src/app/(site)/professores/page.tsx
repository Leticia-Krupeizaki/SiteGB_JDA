import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { ContactCTA } from '@/components/home/ContactCTA';
import { InstructorCards } from '@/components/instructors/InstructorCards';
import { PageHeader } from '@/components/layout/PageHeader';
import { Container } from '@/components/ui/Container';
import { site } from '@/config/site';
import { instructors } from '@/data/instructors';
import { getSiteImages } from '@/lib/content/site-images';

export const metadata: Metadata = pageMetadata({
  title: 'Professores de Jiu-Jitsu',
  description: `Conheça a equipe de professores da ${site.name}, em Curitiba: trajetória, conquistas e a mensagem de cada um para quem quer começar no Jiu-Jitsu.`,
  path: '/professores',
});

export default async function ProfessoresPage() {
  const images = await getSiteImages();
  // Só o que o componente do navegador usa (fotos em src/data/site-images.ts: `professor-<id>` no
  // card e `professor-<id>-trajetoria` no painel da trajetória).
  const cards = instructors.map((instructor) => ({
    ...instructor,
    photo: images[`professor-${instructor.id}`] ?? null,
    trajectoryPhoto: images[`professor-${instructor.id}-trajetoria`] ?? null,
  }));

  return (
    <>
      <PageHeader title="Professores" description="Conheça a equipe que conduz os treinos da unidade." />
      <section className="py-16 sm:py-20 lg:pb-28">
        <Container>
          <p className="mb-10 text-gb-mute">Passe o mouse ou toque na foto para conhecer a trajetória de cada professor.</p>
          <InstructorCards instructors={cards} />
        </Container>
      </section>
      <ContactCTA />
    </>
  );
}

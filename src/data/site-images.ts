import type { StaticImageData } from 'next/image';
import schoolLogo from '@/assets/marca/logo-escola-jda.png';
import unitPhoto from '@/assets/home/unidade-turma-reunida.webp';
import beyondMatPhoto from '@/assets/programas/alem-do-tatame-confraternizacao.webp';
import fabioPhoto from '@/assets/professores/fabio-daurelio-gusso-filho.webp';
import fabioTrajectoryPhoto from '@/assets/professores/fabio-daurelio-gusso-filho-trajetoria.webp';
import flavioPhoto from '@/assets/professores/flavio-souza.webp';
import flavioTrajectoryPhoto from '@/assets/professores/flavio-souza-trajetoria.webp';
import renanPhoto from '@/assets/professores/renan-antunes-de-sa.webp';
import renanTrajectoryPhoto from '@/assets/professores/renan-antunes-de-sa-trajetoria.webp';
import samayraPhoto from '@/assets/professores/samayra-da-silva-zaura.webp';
import samayraTrajectoryPhoto from '@/assets/professores/samayra-da-silva-zaura-trajetoria.webp';
import premiumSeal from '@/assets/selo-escola-premium-2026.jpg';
import { site } from '@/config/site';
import { history } from './history';
import { instructors } from './instructors';
import { legacyWall } from './legacy';

/**
 * Espaços de foto do site. `image: null` mostra o quadro "Foto a definir".
 *
 * Para colocar ou trocar uma foto: salve o arquivo em src/assets/ (JPG ou WebP,
 * no tamanho indicado em `hint`), importe-o no topo deste arquivo e preencha
 * `image` com `{ src: <import>, alt: '<descrição da foto>' }`.
 */
export type SiteImageSlot = {
  key: string;
  /** Onde aparece e qual formato usar. */
  hint: string;
  image: null | { src: StaticImageData; alt: string };
};

/** Fotos dos professores (src/assets/professores/), pelo `id` em src/data/instructors.ts. */
const instructorPhotos: Record<string, { src: StaticImageData; alt: string }> = {
  'samayra-da-silva-zaura': {
    src: samayraPhoto,
    alt: 'Professora Samayra da Silva Zaura sorrindo, sentada no tatame de um campeonato, de kimono branco da Gracie Barra',
  },
  'flavio-souza': {
    src: flavioPhoto,
    alt: 'Professor Flávio Souza sentado à beira do tatame, de kimono branco da Gracie Barra, olhando para cima',
  },
  'renan-antunes-de-sa': {
    src: renanPhoto,
    alt: 'Professor Renan Antunes de Sá de kimono branco da Gracie Barra e faixa preta, em pé na área de luta de um campeonato',
  },
  'fabio-daurelio-gusso-filho': {
    src: fabioPhoto,
    alt: 'Professor Fabio Daurelio Gusso Filho de kimono azul da Gracie Barra, em pé com as mãos na cintura na área de um campeonato',
  },
};

/**
 * Segunda foto de cada professor: aparece no painel da trajetória (computador), no
 * lugar de repetir a foto do card. Sem ela, o painel usa a foto do card.
 */
const instructorTrajectoryPhotos: Record<string, { src: StaticImageData; alt: string }> = {
  'samayra-da-silva-zaura': {
    src: samayraTrajectoryPhoto,
    alt: 'Professora Samayra da Silva Zaura de kimono azul da Gracie Barra, com o braço erguido pelo árbitro após vencer uma luta',
  },
  'flavio-souza': {
    src: flavioTrajectoryPhoto,
    alt: 'Professor Flávio Souza de kimono branco e faixa preta, sorrindo enquanto segura a manga do kimono azul de um aluno no treino',
  },
  'renan-antunes-de-sa': {
    src: renanTrajectoryPhoto,
    alt: 'Professor Renan Antunes de Sá de kimono azul da Gracie Barra e faixa preta, em movimento no treino',
  },
  'fabio-daurelio-gusso-filho': {
    src: fabioTrajectoryPhoto,
    alt: 'Professor Fabio Daurelio Gusso Filho de kimono azul da Gracie Barra, comemorando durante uma luta de campeonato',
  },
};

export const siteImageSlots: SiteImageSlot[] = [
  {
    key: 'home-unidade',
    hint: 'Página inicial, seção "Somos…". Horizontal, aparece inteira, sem corte (até 1600 px).',
    image: {
      src: unitPhoto,
      alt: 'Turma de adultos da Gracie Barra Jardim das Américas reunida no tatame, de kimonos azuis e brancos, com o retrato do Mestre Carlos Gracie Jr. ao fundo',
    },
  },
  {
    key: 'sobre-historia',
    hint: 'A academia, ao lado do texto da história. Vertical fica melhor (até 1600 px).',
    image: history.photo,
  },
  {
    key: 'programas-alem-do-tatame',
    hint: 'Programas, abaixo de "Muito além do tatame". Horizontal, cortada em 4:3 (até 1600 px).',
    image: {
      src: beyondMatPhoto,
      alt: 'Confraternização de alunos, professores e famílias da academia, com adultos e crianças reunidos em frente a uma casa',
    },
  },
  ...instructors.map((instructor) => ({
    key: `professor-${instructor.id}`,
    hint: `Professores, ${instructor.name}. Retrato vertical, de preferência de kimono, com o professor centralizado (até 1200 px).`,
    image: instructorPhotos[instructor.id] ?? null,
  })),
  ...instructors.map((instructor) => ({
    key: `professor-${instructor.id}-trajetoria`,
    hint: `Professores, ${instructor.name}, painel da trajetória (computador). Outra foto vertical do professor, diferente da do card (até 1200 px).`,
    image: instructorTrajectoryPhotos[instructor.id] ?? null,
  })),
  ...legacyWall.map((master) => ({
    key: `legado-${master.id}`,
    hint: `Mural do Legado, ${master.name}. Quadrado ou vertical; aparece cortado em 4:5, centralizado (até 800 px).`,
    image: master.photo,
  })),
  {
    key: 'marca-selo-premium',
    hint: 'Topo da página inicial e rodapé, sobre fundo preto. Arquivo oficial do ano, quadrado.',
    image: { src: premiumSeal, alt: 'Selo Escola Premium Gracie Barra, certificação 2026' },
  },
  {
    key: 'marca-logo-escola',
    hint: 'Topo da página inicial (marca d’água) e rodapé, sobre fundo preto. Quadrado.',
    image: { src: schoolLogo, alt: `Logo ${site.name}: Jiu-Jitsu & Defesa Pessoal, Jardim das Américas, Curitiba, PR` },
  },
];

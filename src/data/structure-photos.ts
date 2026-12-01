import type { StaticImageData } from 'next/image';
import fachada from '@/assets/estrutura/1-fachada.webp';
import tatamePrincipal from '@/assets/estrutura/2-tatame-principal.webp';
import recepcao from '@/assets/estrutura/3-recepcao.webp';
import tatamePrincipalVertical from '@/assets/estrutura/4-tatame-principal-vertical.webp';
import convivencia from '@/assets/estrutura/5-convivencia.webp';
import segundoTatame from '@/assets/estrutura/6-segundo-tatame.webp';
import areaExterna from '@/assets/estrutura/7-area-externa.webp';
import espacoEnvidracado from '@/assets/estrutura/8-espaco-envidracado.webp';

/**
 * Texto da seção "Estrutura", escrito a partir do que o site já conta (história da
 * casa da família, valores, acolhimento). Aprovado em 01/12/2026.
 */
export const structureText = {
  lead: 'Uma casa de família que virou casa do Jiu-Jitsu.',
  paragraphs: [
    'Nossa escola nasceu dentro de uma história de família. A casa, conquistada há muitos anos pelo pai de Fabio, nosso fundador, ganhou um novo propósito e abriu as portas para receber outras famílias, agora unidas pelo Jiu-Jitsu.',
    'Temos, logo na entrada, uma recepção acolhedora; para os treinos, dois tatames; e, para antes e depois dos treinos, espaços para os alunos descansarem e socializarem, inclusive uma área ao ar livre.',
    'Um espaço feito para aprender, conviver e evoluir juntos, onde irmandade, integridade e desenvolvimento estão nas paredes e, principalmente, no tatame.',
  ],
};

/**
 * Fotos da seção "Estrutura" (página A academia), na ordem da grade.
 * Arquivos em src/assets/estrutura/ (fotos do cliente, 27/11/2026).
 * `label` é o nome do espaço mostrado na foto (conferidos com o cliente em 01/12/2026).
 */
export type StructurePhoto = { src: StaticImageData; alt: string; label: string };

export const structurePhotos: StructurePhoto[] = [
  {
    src: fachada,
    label: 'Fachada',
    alt: 'Fachada azul da Gracie Barra Jardim das Américas, com as placas da escola e o selo Escola Premium',
  },
  {
    src: tatamePrincipal,
    label: 'Tatame principal',
    alt: 'Tatame principal visto da entrada, com banco de madeira, parede azul com o nome Gracie Barra e estrutura metálica no teto',
  },
  { src: recepcao, label: 'Recepção', alt: 'Recepção com balcão preto e branco, logo da escola na parede e quadros dos mestres' },
  {
    src: tatamePrincipalVertical,
    label: 'Tatame principal',
    alt: 'Vista de cima do tatame principal azul, com o retrato do Mestre Carlos Gracie Jr. ao fundo',
  },
  {
    src: convivencia,
    label: 'Área de convivência',
    alt: 'Área de convivência com cadeiras, armários, mesa e a parede com os valores Irmandade, Integridade e Desenvolvimento',
  },
  { src: segundoTatame, label: 'Segundo tatame', alt: 'Segundo tatame, com teto de madeira, paredes azuis e quadros do currículo' },
  { src: areaExterna, label: 'Área externa', alt: 'Jardim com gramado, caminho de pedras e banco de madeira, entre muros azuis com o logo da escola' },
  {
    src: espacoEnvidracado,
    label: 'Área de descanso',
    alt: 'Área de descanso envidraçada com bancos de madeira ao lado do tatame, com o nome Gracie Barra na parede',
  },
];

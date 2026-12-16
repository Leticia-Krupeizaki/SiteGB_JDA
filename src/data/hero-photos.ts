import type { StaticImageData } from 'next/image';
import adultosTatame from '@/assets/home/topo-adultos-tatame.webp';
import femininoGrupo from '@/assets/home/topo-3-feminino-grupo.webp';
import aulaInfantil from '@/assets/home/topo-aula-infantil.webp';
import turmaAdultosSentados from '@/assets/home/topo-turma-adultos-sentados.webp';
import turmaInfantil from '@/assets/home/topo-turma-infantil.webp';
import turmaInfantil2 from '@/assets/home/topo-turma-infantil-2.webp';
import turmaToda from '@/assets/home/topo-turma-toda.webp';

/**
 * Carrossel de fotos no fundo do topo da página inicial (fotos enviadas pelo cliente).
 * As fotos trocam sozinhas, na ordem abaixo, escurecidas atrás do texto.
 *
 * Para incluir uma foto: salve em src/assets/home/ (JPG ou WebP, horizontal de
 * preferência, até 2400 px), importe no topo e acrescente à lista. `position`
 * escolhe que parte da foto aparece quando ela é cortada (CSS object-position,
 * ex.: 'center 30%' mostra mais o alto da foto); o padrão é o centro.
 */
export type HeroPhoto = { src: StaticImageData; alt: string; position?: string };

export const heroPhotos: HeroPhoto[] = [
  { src: adultosTatame, alt: 'Alunos e professor da Gracie Barra Jardim das Américas, de kimonos azuis e brancos, abraçados no tatame', position: 'center 40%' },
  { src: femininoGrupo, alt: 'Alunas da academia de kimono, em frente ao retrato do Mestre Carlos Gracie Jr.' },
  { src: aulaInfantil, alt: 'Professores conduzindo a aula infantil, com as crianças sentadas no tatame', position: '28% center' },
  { src: turmaAdultosSentados, alt: 'Turma de adultos sentada no tatame no fim da aula, em frente ao retrato do Mestre Carlos Gracie Jr.' },
  { src: turmaInfantil, alt: 'Turma infantil com os professores no tatame, em frente ao retrato do Mestre Carlos Gracie Jr.', position: 'center 40%' },
  { src: turmaToda, alt: 'Turma da academia reunida no tatame no fim da aula', position: 'center 30%' },
  { src: turmaInfantil2, alt: 'Turma infantil de kimonos rosa e azuis sentada no tatame, com os professores', position: 'center 25%' },
];

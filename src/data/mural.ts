import type { MuralCategory, MuralPost } from '@/types/mural';

export const muralCategories: { id: MuralCategory; label: string }[] = [
  { id: 'TREINOS', label: 'Treinos' },
  { id: 'GRADUACOES', label: 'Graduações' },
  { id: 'CAMPEONATOS', label: 'Campeonatos' },
  { id: 'EVENTOS', label: 'Eventos' },
  { id: 'COMUNIDADE', label: 'Comunidade' },
];

/**
 * Botões de filtro por categoria (Todas, Treinos, Graduações...) acima das fotos do mural.
 * Desligados a pedido do cliente em 01/12/2026: o mural mostra todas as fotos juntas.
 * Para voltar com os filtros, troque para `true` (as categorias de cada foto continuam
 * cadastradas abaixo).
 */
export const showMuralCategoryFilter = false;

export const categoryLabel = Object.fromEntries(muralCategories.map((c) => [c.id, c.label])) as Record<MuralCategory, string>;

/**
 * Fotos do mural, da mais recente para a mais antiga. Site estático: para publicar
 * uma foto, salve-a em public/fotos/mural/ (WebP, até 1600 px no maior lado, sem dados de
 * localização) e acrescente um item no início da lista. Só publique com autorização
 * de quem aparece (e dos responsáveis, se houver menores). Para retirar, apague o
 * item e o arquivo.
 *
 * Exemplo de item:
 *   { id: 'graduacao-nov-2026', category: 'GRADUACOES', caption: 'Graduação de novembro',
 *     imageUrl: '/fotos/mural/graduacao-nov-2026.webp', width: 1600, height: 1067 },
 */
export const muralPosts: MuralPost[] = [
  // Antiga foto da seção "Somos" da página inicial (trocada em 01/12/2026), mantida no mural.
  {
    id: 'comunidade-turma-academia',
    category: 'COMUNIDADE',
    caption: 'Alunos e professores da academia reunidos no tatame, com o retrato do Mestre Carlos Gracie Jr. ao fundo',
    imageUrl: '/fotos/mural/comunidade-turma-academia.webp',
    width: 1600,
    height: 725,
  },
  // Fotos enviadas pelo cliente em 27/11/2026 (as mesmas do carrossel do topo da página inicial).
  {
    id: 'comunidade-alunas-retrato-mestre',
    category: 'COMUNIDADE',
    caption: 'Alunas da academia em frente ao retrato do Mestre Carlos Gracie Jr.',
    imageUrl: '/fotos/mural/comunidade-alunas-retrato-mestre.webp',
    width: 1280,
    height: 960,
  },
  {
    id: 'comunidade-professores-faixas-pretas',
    category: 'COMUNIDADE',
    caption: 'Professores e faixas-pretas da unidade',
    imageUrl: '/fotos/mural/comunidade-professores-faixas-pretas.webp',
    width: 960,
    height: 1280,
  },
  {
    id: 'comunidade-encontro-feminino-tatame',
    category: 'COMUNIDADE',
    caption: 'Encontro feminino no tatame',
    imageUrl: '/fotos/mural/comunidade-encontro-feminino-tatame.webp',
    width: 1280,
    height: 960,
  },
  // Fotos da pasta do cliente (FOTOS FIM DE AULA, GB, GBF, GBK), escolhidas em 01/12/2026. Publicação das crianças autorizada pelos responsáveis (confirmado pelo cliente).
  {
    id: 'gbk-turma-fim-de-aula',
    category: 'COMUNIDADE',
    caption: 'Turma infantil (GBK) reunida com os professores no fim da aula',
    imageUrl: '/fotos/mural/gbk-turma-fim-de-aula.webp',
    width: 1159,
    height: 979,
  },
  {
    id: 'gb-treino-rola-1',
    category: 'TREINOS',
    caption: 'Treino de adultos no tatame',
    imageUrl: '/fotos/mural/gb-treino-rola-1.webp',
    width: 900,
    height: 1600,
  },
  {
    id: 'gb-turma-fim-de-aula',
    category: 'COMUNIDADE',
    caption: 'Turma de adultos reunida no fim da aula',
    imageUrl: '/fotos/mural/gb-turma-fim-de-aula.webp',
    width: 1049,
    height: 878,
  },
  {
    id: 'gbk-treino-1',
    category: 'TREINOS',
    caption: 'Professor orientando aluno no treino infantil (GBK)',
    imageUrl: '/fotos/mural/gbk-treino-1.webp',
    width: 900,
    height: 1600,
  },
  {
    id: 'gbk-turma-meninas',
    category: 'COMUNIDADE',
    caption: 'Alunas e alunos do infantil (GBK) com os professores em frente ao retrato do Mestre Carlos Gracie Jr.',
    imageUrl: '/fotos/mural/gbk-turma-meninas.webp',
    width: 1200,
    height: 1600,
  },
  {
    id: 'gb-treino-2',
    category: 'TREINOS',
    caption: 'Treino de adultos de kimono azul',
    imageUrl: '/fotos/mural/gb-treino-2.webp',
    width: 900,
    height: 1600,
  },
  {
    id: 'gbk-turma-feminina',
    category: 'COMUNIDADE',
    caption: 'Turma infantil com as alunas de kimono rosa e os professores',
    imageUrl: '/fotos/mural/gbk-turma-feminina.webp',
    width: 1072,
    height: 959,
  },
  {
    id: 'gbf-treino-1',
    category: 'TREINOS',
    caption: 'Alunas no treino feminino (GBF)',
    imageUrl: '/fotos/mural/gbf-treino-1.webp',
    width: 1200,
    height: 1600,
  },
  {
    id: 'gb-turma-reunida',
    category: 'COMUNIDADE',
    caption: 'Turma de adultos de kimonos brancos e azuis reunida no tatame',
    imageUrl: '/fotos/mural/gb-turma-reunida.webp',
    width: 1600,
    height: 1542,
  },
  {
    id: 'gbk-treino-2',
    category: 'TREINOS',
    caption: 'Professora orientando aluno no treino infantil (GBK)',
    imageUrl: '/fotos/mural/gbk-treino-2.webp',
    width: 900,
    height: 1600,
  },
  {
    id: 'gb-treino-3',
    category: 'TREINOS',
    caption: 'Treino de adultos no tatame com o nome Gracie Barra ao fundo',
    imageUrl: '/fotos/mural/gb-treino-3.webp',
    width: 900,
    height: 1600,
  },
  {
    id: 'gbf-turma-feminina',
    category: 'COMUNIDADE',
    caption: 'Turma feminina reunida em frente ao retrato do Mestre Carlos Gracie Jr.',
    imageUrl: '/fotos/mural/gbf-turma-feminina.webp',
    width: 1200,
    height: 1600,
  },
  {
    id: 'gbk-treino-3',
    category: 'TREINOS',
    caption: 'Professor com aluno no treino infantil (GBK)',
    imageUrl: '/fotos/mural/gbk-treino-3.webp',
    width: 900,
    height: 1600,
  },
  {
    id: 'gb-treino-4',
    category: 'TREINOS',
    caption: 'Treino de adultos em frente ao retrato do Mestre Carlos Gracie Jr.',
    imageUrl: '/fotos/mural/gb-treino-4.webp',
    width: 900,
    height: 1600,
  },
  {
    id: 'gbk-aula-professora',
    category: 'TREINOS',
    caption: 'Professora conduzindo a aula infantil (GBK)',
    imageUrl: '/fotos/mural/gbk-aula-professora.webp',
    width: 1600,
    height: 900,
  },
  {
    id: 'gb-turma-adultos',
    category: 'COMUNIDADE',
    caption: 'Turma de adultos de kimono azul e branco reunida no tatame',
    imageUrl: '/fotos/mural/gb-turma-adultos.webp',
    width: 1200,
    height: 1600,
  },
  {
    id: 'gbk-alunos',
    category: 'TREINOS',
    caption: 'Crianças do infantil (GBK) de kimono no tatame',
    imageUrl: '/fotos/mural/gbk-alunos.webp',
    width: 900,
    height: 1600,
  },
  {
    id: 'gb-treino-5',
    category: 'TREINOS',
    caption: 'Treino de adultos no tatame',
    imageUrl: '/fotos/mural/gb-treino-5.webp',
    width: 900,
    height: 1600,
  },
  {
    id: 'gbk-treino-professora',
    category: 'TREINOS',
    caption: 'Professora com os alunos do infantil (GBK)',
    imageUrl: '/fotos/mural/gbk-treino-professora.webp',
    width: 900,
    height: 1600,
  },
  {
    id: 'gb-treino-6',
    category: 'TREINOS',
    caption: 'Treino de adultos no tatame',
    imageUrl: '/fotos/mural/gb-treino-6.webp',
    width: 960,
    height: 1280,
  },
  {
    id: 'gbk-treino-4',
    category: 'TREINOS',
    caption: 'Dois alunos do infantil (GBK) treinando',
    imageUrl: '/fotos/mural/gbk-treino-4.webp',
    width: 900,
    height: 1600,
  },
  {
    id: 'gb-turma-adultos-2',
    category: 'COMUNIDADE',
    caption: 'Turma de adultos reunida em frente ao retrato do Mestre Carlos Gracie Jr.',
    imageUrl: '/fotos/mural/gb-turma-adultos-2.webp',
    width: 1600,
    height: 1525,
  },
];

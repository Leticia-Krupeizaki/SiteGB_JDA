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
];

import Link from 'next/link';
import { site } from '@/config/site';

/**
 * Nome da unidade em texto, no lugar do logotipo (pedido do cliente).
 * "Gracie Barra" sai em UMA cor, como nas combinações do manual da marca
 * (p. 9–10): preto sobre branco, branco sobre fundo escuro. Não é o logotipo
 * oficial "Linear"/"Verticalizada"; trocar pelo arquivo oficial quando houver
 * (docs/IDENTIDADE-VISUAL.md).
 *
 * `premium`: mostra "Premium" na segunda linha. Só onde há espaço (rodapé):
 * no cabeçalho a linha ficaria ~60 px mais larga e o menu não caberia em 1024 px
 * nem no celular. O nome completo segue no aria-label.
 *
 * As duas linhas têm a mesma largura (pedido do cliente): o espaçamento entre
 * letras da segunda linha foi medido para terminar junto com "Gracie Barra".
 * Com "Premium" a segunda linha é mais longa, então "Gracie Barra" cresce.
 * Mudou a fonte ou o texto? Meça de novo.
 */
export function Logo({ tone = 'dark', premium = false }: { tone?: 'dark' | 'light'; premium?: boolean }) {
  const main = tone === 'dark' ? 'text-gb-ink' : 'text-gb-white';

  return (
    <Link href="/" className="focus-ring flex shrink-0 flex-col leading-none whitespace-nowrap" aria-label={`${site.name}, página inicial`}>
      <span className={`font-display font-extrabold uppercase tracking-wide ${premium ? 'text-[2.125rem]' : 'text-2xl'} ${main}`}>Gracie Barra</span>
      <span className={`mt-0.5 font-display text-sm font-semibold uppercase tracking-[0.075em] ${tone === 'dark' ? 'text-gb-navy' : 'text-gb-line'}`}>
        {premium && 'Premium '}Jardim das Américas
      </span>
    </Link>
  );
}

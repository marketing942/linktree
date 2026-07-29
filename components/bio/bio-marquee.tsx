// ---------------------------------------------------------------------------
// Faixa que corre infinitamente, sem JavaScript.
//
// Reaproveita a receita dos carrosséis que a marca já usa (o `.vitrine-track`
// do site oficial e o `.carousel__track` da landing da Unicive): duas metades
// idênticas deslizando até -50%. Quando a animação reinicia, a segunda metade
// está exatamente onde a primeira começou, então não existe emenda visível.
//
// É Server Component de propósito: o visitante não baixa nenhum KB de JS para
// ver o carrossel rodar.
// ---------------------------------------------------------------------------

import type { CSSProperties } from "react";

/**
 * Com poucos itens a faixa fica mais curta que a tela e o loop mostra buracos.
 * Repetir até esse mínimo por metade resolve — a mesma constante do
 * `ImageMarquee` do site oficial.
 */
const MIN_ITENS_POR_METADE = 6;

type BioMarqueeProps<T> = {
  items: T[];
  /** Como desenhar um item. Recebe o índice ORIGINAL, não o da faixa duplicada. */
  children: (item: T, index: number) => React.ReactNode;
  /** Identificador estável do item, para a key. */
  keyOf: (item: T, index: number) => string;
  /** Segundos para um item atravessar a tela. Menor = mais rápido. */
  segundosPorItem?: number;
  /** `reverse` faz a faixa correr da esquerda para a direita. */
  direcao?: "normal" | "reverse";
  className?: string;
};

export default function BioMarquee<T>({
  items,
  children,
  keyOf,
  segundosPorItem = 6,
  direcao = "normal",
  className,
}: BioMarqueeProps<T>) {
  if (items.length === 0) {
    return null;
  }

  const repeticoes = Math.max(1, Math.ceil(MIN_ITENS_POR_METADE / items.length));
  const metade = Array.from({ length: repeticoes }, () => items).flat();
  const duracao = metade.length * segundosPorItem;

  return (
    <div className={`bio-marquee ${className ?? ""}`}>
      {/*
        O espaçamento é `mr-3` em CADA item, e não `gap` na faixa. Parece igual
        e não é: com `gap`, a faixa tem 2N itens mas só 2N-1 espaços, então
        metade da largura cai meio espaço antes do item N — e o loop dá um
        pulinho de ~6px a cada volta. Com margem em todos os itens (inclusive o
        último), 50% bate exatamente no início da segunda metade.
      */}
      <ul
        className="bio-marquee-track"
        data-direcao={direcao}
        style={{ "--bio-marquee-duration": `${duracao}s` } as CSSProperties}
      >
        {[...metade, ...metade].map((item, posicao) => {
          const original = posicao % items.length;
          // A segunda metade existe só para o loop: leitor de tela leria tudo
          // duas vezes se ela não fosse escondida.
          const ehCopia = posicao >= metade.length;

          return (
            <li
              key={`${keyOf(item, original)}-${posicao}`}
              aria-hidden={ehCopia || undefined}
              className="mr-3 shrink-0"
            >
              {children(item, original)}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Aba PILARES — o posicionamento da marca.
//
// É a aba que o Linktree não tem: em vez de só despejar links, a página explica
// em três linhas por que a marca existe. A numeração em outline repete o
// tratamento do texto gigante do rodapé do site oficial.
// ---------------------------------------------------------------------------

import BioIcon from "@/components/ui/bio-icon";
import type { BioPillar } from "@/types/bio";

type PillarListProps = {
  pillars: BioPillar[];
};

export default function PillarList({ pillars }: PillarListProps) {
  if (pillars.length === 0) {
    return (
      <p className="rounded-xl border border-(--bio-border) bg-(--bio-surface) px-4 py-8 text-center text-sm text-(--bio-ink-dim)">
        Nenhum pilar publicado no momento.
      </p>
    );
  }

  return (
    <ol className="flex flex-col gap-3">
      {pillars.map((pillar, index) => (
        <li
          key={pillar.id}
          className="bio-pillar bio-rise rounded-xl p-4"
          style={{ "--bio-delay": `${Math.min(index, 8) * 60}ms` } as React.CSSProperties}
        >
          <div className="flex items-start gap-3.5">
            <span className="bio-pillar-number shrink-0 text-3xl leading-none font-bold tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="min-w-0 flex-1">
              <h3 className="flex items-center gap-2 text-base leading-tight font-bold uppercase tracking-[0.05em] text-white">
                <BioIcon name={pillar.icon} className="size-4 shrink-0 text-(--cppem)" />
                {pillar.title}
              </h3>
              {pillar.description ? (
                <p className="mt-1.5 text-sm leading-relaxed text-(--bio-ink-soft)">
                  {pillar.description}
                </p>
              ) : null}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

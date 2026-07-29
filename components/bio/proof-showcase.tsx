// ---------------------------------------------------------------------------
// Aba PROVAS — dois carrosséis infinitos, correndo em sentidos opostos.
//
// Grade estática mostrava tudo de uma vez e obrigava a rolar muito quando a
// marca tem 30 fotos. O carrossel resolve os dois: cabe em qualquer quantidade
// e a página fica viva sem pedir nada de quem está olhando.
//
// Duas naturezas diferentes de prova, com tratamento visual diferente:
//
//   Aprovação / Formação → foto de pessoa ou de cena, recortada (object-cover)
//                          com nome e conquista sobrepostos.
//   Depoimento           → print de conversa. Nunca recortar: o texto está na
//                          imagem. Vai em fundo claro com object-contain, mesmo
//                          tratamento que o site oficial dá aos feedbacks.
//
// Os rótulos e o formato do card vêm da marca (`brand.proof`): "Quem já passou"
// serve para aprovado de concurso e não serve para aluno de colégio.
// ---------------------------------------------------------------------------

import Image from "next/image";
import BioMarquee from "@/components/bio/bio-marquee";
import type { Brand } from "@/lib/brands";
import type { BioProof } from "@/types/bio";

type ProofShowcaseProps = {
  proofs: BioProof[];
  brand: Brand;
};

export default function ProofShowcase({ proofs, brand }: ProofShowcaseProps) {
  const pessoas = proofs.filter((proof) => proof.kind !== "Depoimento");
  const depoimentos = proofs.filter((proof) => proof.kind === "Depoimento");

  const rotuloPessoas = brand.proof?.peopleLabel ?? "Quem já passou";
  const rotuloDepoimentos = brand.proof?.testimonialsLabel ?? "O que eles dizem";
  const paisagem = brand.proof?.peopleShape === "paisagem";

  if (proofs.length === 0) {
    return (
      <p className="rounded-xl border border-(--bio-border) bg-(--bio-surface) px-4 py-8 text-center text-sm text-(--bio-ink-dim)">
        Nenhuma prova social publicada no momento.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      {pessoas.length > 0 ? (
        <section>
          <SectionLabel title={rotuloPessoas} count={pessoas.length} />
          <BioMarquee
            items={pessoas}
            keyOf={(proof) => proof.id}
            segundosPorItem={paisagem ? 7 : 6}
            className="bio-rise"
          >
            {(proof) => (
              <ProofCard proof={proof} paisagem={paisagem} altPadrao={rotuloPessoas} />
            )}
          </BioMarquee>
        </section>
      ) : null}

      {depoimentos.length > 0 ? (
        <section>
          <SectionLabel title={rotuloDepoimentos} count={depoimentos.length} />
          <BioMarquee
            items={depoimentos}
            keyOf={(proof) => proof.id}
            segundosPorItem={7}
            direcao="reverse"
            className="bio-rise"
          >
            {(proof) => <TestimonialCard proof={proof} marca={brand.name} />}
          </BioMarquee>
        </section>
      ) : null}
    </div>
  );
}

function ProofCard({
  proof,
  paisagem,
  altPadrao,
}: {
  proof: BioProof;
  paisagem: boolean;
  /** Usado quando a foto não tem nome nem tarja — alt vazio seria pior. */
  altPadrao: string;
}) {
  const alt = proof.name
    ? `${proof.name} — ${proof.achievement}`
    : proof.achievement || altPadrao;

  return (
    <article
      className={`bio-proof rounded-xl ${paisagem ? "w-60 sm:w-68" : "w-38 sm:w-42"}`}
    >
      <div className={`relative w-full ${paisagem ? "aspect-4/3" : "aspect-3/4"}`}>
        <Image
          src={proof.image}
          alt={alt}
          fill
          sizes={paisagem ? "(max-width: 640px) 15rem, 17rem" : "(max-width: 640px) 9.5rem, 10.5rem"}
          className="object-cover"
        />
        <span className="bio-proof-veil absolute inset-0" />
      </div>

      {proof.achievement ? (
        <span className="bio-proof-tag absolute left-2 top-2 rounded px-1.5 py-0.5 text-[0.52rem] font-bold uppercase">
          {proof.achievement}
        </span>
      ) : null}

      {proof.name || proof.detail ? (
        <div className="absolute inset-x-0 bottom-0 p-2.5">
          {proof.name ? (
            <p className="truncate text-xs leading-tight font-bold uppercase tracking-[0.04em] text-white">
              {proof.name}
            </p>
          ) : null}
          {proof.detail ? (
            <p className="mt-0.5 truncate text-[0.65rem] text-(--cppem)">{proof.detail}</p>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

function TestimonialCard({ proof, marca }: { proof: BioProof; marca: string }) {
  return (
    <div className="bio-proof w-46 rounded-xl bg-white p-1 sm:w-52">
      <div className="relative aspect-4/5 w-full">
        <Image
          src={proof.image}
          alt={proof.name ? `Depoimento de ${proof.name}` : `Depoimento de aluno — ${marca}`}
          fill
          sizes="(max-width: 640px) 11.5rem, 13rem"
          className="rounded-lg object-contain"
        />
      </div>
    </div>
  );
}

function SectionLabel({ title, count }: { title: string; count: number }) {
  return (
    <div className="mb-3 flex items-baseline justify-between gap-3">
      <h2 className="text-sm font-bold uppercase tracking-[0.22em] text-(--cppem)">{title}</h2>
      <span className="text-[0.7rem] tabular-nums text-(--bio-ink-faint)">{count}</span>
    </div>
  );
}

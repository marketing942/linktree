// ---------------------------------------------------------------------------
// Topo da bio: logo original da marca, nome, posicionamento e números.
//
// A logo NÃO é recortada em círculo (o que o Linktree faz e come as pontas do
// brasão). Ela fica inteira dentro de um anel, com o mesmo brilho da cor da
// marca que o site oficial usa no hero.
//
// Redes sociais NÃO ficam aqui — só no rodapé. Ver o comentário no fim.
// ---------------------------------------------------------------------------

import Image from "next/image";
import ShareButton from "@/components/bio/share-button";
import type { Brand } from "@/lib/brands";

export default function BioHero({ brand }: { brand: Brand }) {
  return (
    <header className="flex flex-col items-center pt-9 text-center sm:pt-12">
      {/* Barra fina com o @ e o botão de compartilhar */}
      <div className="mb-8 flex w-full items-center justify-between gap-3">
        <span className="rounded-full border border-(--bio-border) bg-(--bio-surface) px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-(--bio-ink-dim)">
          {brand.handle}
        </span>
        <ShareButton title={brand.name} />
      </div>

      {/* Logo com anel */}
      <div className="relative grid size-30 place-items-center">
        <span className="bio-logo-ring absolute inset-0 rounded-full" aria-hidden="true" />
        {/*
          Preto CHAPADO, não translúcido. Nem toda logo tem canal alfa: a do
          CPPEM (logomarrom.webp) é um WebP lossy, ou seja, um quadrado preto
          opaco com o leão dourado dentro. Sobre um disco a 88% esse quadrado
          aparecia recortado, com quinas visíveis. Preto puro (#000, o mesmo do
          arquivo) faz o quadrado desaparecer no disco.

          Logo com alfa (Colégio, Unicive) não se importa: o preto fica atrás
          da transparência do mesmo jeito. Por isso a cor é um token — marca
          com alfa pode trocar o disco pela cor do próprio fundo.
        */}
        <span
          className="bio-logo-glow absolute inset-[2px] rounded-full bg-(--bio-logo-disc)"
          aria-hidden="true"
        />
        {/* `logoRound` é para foto de pessoa, que precisa preencher o disco.
            Brasão continua inteiro e centralizado — recortar come as pontas. */}
        {brand.logoRound ? (
          // O recorte redondo mora no wrapper, não na imagem: é ele que corta o
          // que sobra quando `logoFraming` amplia a foto para achar o rosto.
          <span className="relative block size-23 overflow-hidden rounded-full">
            <Image
              src={brand.logo.src}
              alt={brand.logo.alt}
              width={184}
              height={184}
              priority
              className="h-full w-full object-cover"
              style={
                brand.logoFraming
                  ? {
                      transform: `scale(${brand.logoFraming.scale})`,
                      transformOrigin: brand.logoFraming.origin,
                    }
                  : undefined
              }
            />
          </span>
        ) : (
          <Image
            src={brand.logo.src}
            alt={brand.logo.alt}
            width={92}
            height={92}
            priority
            className="relative size-20 object-contain"
          />
        )}
      </div>

      <h1 className="mt-5 text-3xl leading-none font-bold uppercase tracking-[0.06em] text-white sm:text-4xl">
        {brand.name}
      </h1>

      <p className="mt-3 max-w-100 text-sm leading-relaxed text-(--bio-ink-soft)">
        {brand.tagline}
      </p>

      {/* Números de credibilidade. Marca sem números confirmados não mostra a
          barra — melhor não ter do que ter com número chutado. */}
      {brand.stats.length > 0 ? (
      <div className="mt-6 flex w-full items-stretch rounded-xl px-1 py-3 bio-stat-bar">
        {brand.stats.map((stat, index) => (
          <div key={stat.label} className="flex flex-1 items-center">
            {index > 0 ? (
              <span className="bio-stat-divider mx-1 h-8 w-px shrink-0" aria-hidden="true" />
            ) : null}
            <div className="flex-1">
              <p className="text-lg leading-none font-bold text-(--cppem)">{stat.value}</p>
              <p className="mt-1 text-[0.62rem] uppercase tracking-[0.14em] text-(--bio-ink-dim)">
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>
      ) : null}

      {/*
        As redes ficam SÓ no rodapé. Aqui em cima elas competiam com os botões
        da bio pelo primeiro clique — e o primeiro clique é o que a página
        existe para conquistar. Quem quer a rede rola até o fim e acha.
      */}
    </header>
  );
}

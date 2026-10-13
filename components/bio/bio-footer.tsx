// ---------------------------------------------------------------------------
// Rodapé profissional.
//
// Mesma estrutura do rodapé do site oficial — colunas de navegação, dados da
// empresa e a marca d'água gigante em outline — comprimida para a largura de
// uma coluna de bio. É o que separa a página de um linktree genérico: quem
// rola até o fim vê CNPJ, razão social e política de privacidade.
// ---------------------------------------------------------------------------

import Image from "next/image";
import TrackedLink from "@/components/bio/tracked-link";
import { socialIcons } from "@/components/ui/social-icons";
import type { Brand } from "@/lib/brands";

export default function BioFooter({ brand }: { brand: Brand }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bio-footer mt-10 pt-7">
      <div className="bio-shell">
        {/*
          Logo de um lado, redes do outro, na mesma linha. Antes havia aqui uma
          frase de descrição e as redes ganhavam uma faixa só delas mais abaixo:
          eram duas linhas a mais num rodapé que já passava de uma tela no
          celular. A frase repetia a tagline do topo; saiu.

          As redes continuam sendo o ÚNICO lugar delas na página (ver o fim do
          bio-hero.tsx).
        */}
        <div className="flex items-center justify-between gap-3">
          <TrackedLink
            href={brand.siteUrl}
            label="Logo do rodapé"
            section="rodape"
            brand={brand.slug}
            className="shrink-0"
            aria-label={`Site oficial — ${brand.footer.legalName}`}
          >
            <Image
              src={brand.logo.src}
              alt={brand.logo.alt}
              width={52}
              height={52}
              className="size-12 object-contain"
            />
          </TrackedLink>

          {brand.socials.length > 0 ? (
            // `flex-wrap` porque o CPPEM tem sete redes: num celular estreito
            // elas não cabem ao lado da logo e descem para uma segunda linha.
            <nav aria-label="Redes sociais" className="flex flex-wrap justify-end gap-1.5">
              {brand.socials.map((social) => {
                const Icon = socialIcons[social.key];
                return (
                  <TrackedLink
                    key={social.key}
                    href={social.href}
                    label={social.label}
                    section="rodape-redes"
                    brand={brand.slug}
                    aria-label={social.label}
                    className="bio-social grid size-9 place-items-center rounded-lg"
                  >
                    <Icon className="size-4" />
                  </TrackedLink>
                );
              })}
            </nav>
          ) : null}
        </div>

        {/* Colunas de navegação */}
        {/* No desktop cada coluna tem a largura do próprio conteúdo: em três
            terços iguais um e-mail não cabia e quebrava no meio. */}
        <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-[repeat(3,auto)] sm:justify-between">
          {brand.footer.columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="mb-2 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-white">
                {column.title}
              </h2>
              <ul className="flex flex-col gap-1.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {/* `wrap-anywhere`: num celular estreito um e-mail não tem
                        onde quebrar e invadiria a coluna vizinha. */}
                    <TrackedLink
                      href={link.href}
                      label={link.label}
                      section="rodape"
                      brand={brand.slug}
                      className="bio-footer-link text-[0.82rem] leading-snug wrap-anywhere"
                    >
                      {link.label}
                    </TrackedLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Dados legais */}
        <div className="mt-6 flex flex-wrap gap-x-4 gap-y-0.5 border-t border-(--bio-border) pt-4 text-[0.7rem] text-(--bio-ink-faint)">
          <p>
            © {year} {brand.footer.legalName}
          </p>
          {/* Sem CNPJ confirmado a linha some — publicar o CNPJ errado é
              problema jurídico, não cosmético. */}
          {brand.footer.cnpj ? <p>CNPJ: {brand.footer.cnpj}</p> : null}
          <p>Todos os direitos reservados.</p>
        </div>

        {/* Marca d'água */}
        <div className="relative mt-4 pb-6">
          <div
            className="bio-watermark-glow pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-24 w-full max-w-md rounded-full"
            aria-hidden="true"
          />
          <p
            className="bio-watermark relative text-center text-[clamp(2.25rem,13vw,4rem)] font-extrabold"
            aria-hidden="true"
          >
            {brand.footer.watermark}
          </p>
        </div>
      </div>
    </footer>
  );
}

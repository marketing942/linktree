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
    <footer className="bio-footer mt-14 pt-10">
      <div className="bio-shell">
        {/* Marca */}
        <div className="flex items-center gap-3.5">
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
          <p className="text-sm leading-snug text-(--bio-ink-dim)">{brand.footer.description}</p>
        </div>

        {/* Colunas de navegação */}
        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3">
          {brand.footer.columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-white">
                {column.title}
              </h2>
              <ul className="flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <TrackedLink
                      href={link.href}
                      label={link.label}
                      section="rodape"
                      brand={brand.slug}
                      className="bio-footer-link text-sm"
                    >
                      {link.label}
                    </TrackedLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/*
          Redes — o ÚNICO lugar delas na página. Centralizadas e um pouco
          maiores do que eram: aqui elas não competem mais com os botões da bio,
          então podem ter presença.
        */}
        {brand.socials.length > 0 ? (
          <nav
            aria-label="Redes sociais"
            className="mt-10 flex flex-wrap justify-center gap-2.5"
          >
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
                  className="bio-social grid size-10 place-items-center rounded-lg"
                >
                  <Icon className="size-4" />
                </TrackedLink>
              );
            })}
          </nav>
        ) : null}

        {/* Dados legais */}
        <div className="mt-8 flex flex-col gap-1 border-t border-(--bio-border) pt-5 text-xs text-(--bio-ink-faint) sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <p>
            © {year} {brand.footer.legalName}
          </p>
          {/* Sem CNPJ confirmado a linha some — publicar o CNPJ errado é
              problema jurídico, não cosmético. */}
          {brand.footer.cnpj ? <p>CNPJ: {brand.footer.cnpj}</p> : null}
          <p>Todos os direitos reservados.</p>
        </div>

        {/* Marca d'água */}
        <div className="relative mt-6 pb-8">
          <div
            className="bio-watermark-glow pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-32 w-full max-w-md rounded-full"
            aria-hidden="true"
          />
          <p
            className="bio-watermark relative text-center text-[clamp(2.75rem,17vw,5.5rem)] font-extrabold"
            aria-hidden="true"
          >
            {brand.footer.watermark}
          </p>
        </div>
      </div>
    </footer>
  );
}

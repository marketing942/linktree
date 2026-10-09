// ---------------------------------------------------------------------------
// Aba LINKS.
//
// Um mesmo item do Notion vira uma de três formas, decididas pelos campos
// "Capa" e "Destaque":
//
//   Capa preenchida        → card grande com a capa (o "botão com capa foda")
//   Destaque, sem capa     → botão verde sólido, igual ao CTA do site oficial
//   Nenhum dos dois        → botão de vidro escuro, compacto
//
// Assim quem edita o Notion controla a hierarquia da página sem tocar em código.
// ---------------------------------------------------------------------------

import Image from "next/image";
import { ChevronRight } from "lucide-react";
import TrackedLink from "@/components/bio/tracked-link";
import BioIcon from "@/components/ui/bio-icon";
import type { BioLink } from "@/types/bio";

type LinkListProps = {
  links: BioLink[];
  brand: string;
};

export default function LinkList({ links, brand }: LinkListProps) {
  if (links.length === 0) {
    return (
      <p className="rounded-xl border border-(--bio-border) bg-(--bio-surface) px-4 py-8 text-center text-sm text-(--bio-ink-dim)">
        Nenhum link publicado no momento.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {links.map((link, index) => (
        <li
          key={link.id}
          className="bio-rise"
          style={{ "--bio-delay": `${Math.min(index, 8) * 55}ms` } as React.CSSProperties}
        >
          {link.cover ? (
            <CoverLink link={link} brand={brand} />
          ) : (
            <ButtonLink link={link} brand={brand} />
          )}
        </li>
      ))}
    </ul>
  );
}

function CoverLink({ link, brand }: { link: BioLink; brand: string }) {
  return (
    <TrackedLink
      href={link.href}
      label={link.title}
      section="links"
      brand={brand}
      className="bio-cover group rounded-2xl"
    >
      <span className="bio-cover-rule absolute inset-x-0 top-0 z-20 h-px" />

      <span className="relative block aspect-16/9 w-full overflow-hidden">
        <Image
          src={link.cover}
          alt=""
          fill
          sizes="(max-width: 34rem) 100vw, 34rem"
          className="bio-cover-image object-cover"
        />
        <span className="bio-cover-veil absolute inset-0" />
      </span>

      {link.badge ? (
        <span className="bio-badge absolute left-3.5 top-3.5 z-20 rounded-full px-2.5 py-1 text-[0.62rem] font-bold uppercase">
          {link.badge}
        </span>
      ) : null}

      <span className="absolute inset-x-0 bottom-0 z-20 flex items-end gap-3 p-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-(--cppem) text-black">
          <BioIcon name={link.icon} className="size-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-lg leading-tight font-bold uppercase tracking-[0.04em] text-white">
            {link.title}
          </span>
          {link.description ? (
            <span className="mt-0.5 block text-sm leading-snug text-(--bio-ink-soft)">
              {link.description}
            </span>
          ) : null}
        </span>
        <ChevronRight className="bio-link-chevron size-5 shrink-0" aria-hidden="true" />
      </span>
    </TrackedLink>
  );
}

function ButtonLink({ link, brand }: { link: BioLink; brand: string }) {
  const primary = link.featured;

  return (
    <TrackedLink
      href={link.href}
      label={link.title}
      section="links"
      brand={brand}
      className={`${primary ? "bio-link-primary" : "bio-link"} flex w-full items-center gap-3.5 rounded-xl px-4 py-3.5`}
    >
      <span
        className={
          primary
            ? "grid size-11 shrink-0 place-items-center rounded-lg bg-black/12 text-black"
            : "bio-link-icon grid size-11 shrink-0 place-items-center rounded-lg"
        }
      >
        <BioIcon name={link.icon} className="size-5" />
      </span>

      <span className="min-w-0 flex-1">
        <span
          className={`bio-link-title block truncate text-base leading-tight font-bold uppercase tracking-[0.05em] ${
            primary ? "text-black" : "text-white"
          }`}
        >
          {link.title}
        </span>
        {link.description ? (
          <span
            className={`mt-0.5 block truncate text-xs leading-snug ${
              primary ? "text-black/70" : "text-(--bio-ink-dim)"
            }`}
          >
            {link.description}
          </span>
        ) : null}
      </span>

      {link.badge ? (
        <span
          className={`hidden shrink-0 rounded-full px-2 py-0.5 text-[0.6rem] font-bold uppercase sm:block ${
            primary ? "bg-black/15 text-black" : "bio-badge"
          }`}
        >
          {link.badge}
        </span>
      ) : null}

      <ChevronRight
        className={`size-5 shrink-0 ${primary ? "text-black/55" : "bio-link-chevron"}`}
        aria-hidden="true"
      />
    </TrackedLink>
  );
}

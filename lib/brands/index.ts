// ---------------------------------------------------------------------------
// As quatro bios servidas por este projeto.
//
//   links.cppem.com.br/cppem     links.cppem.com.br/unicive
//   links.cppem.com.br/colegio   links.cppem.com.br/everton
//
// As três databases do Notion são COMPARTILHADAS: o que separa o conteúdo de
// cada bio é a coluna "Marca" (multi-select), cujos valores são exatamente os
// `slug` daqui. Um link que serve duas marcas fica numa linha só, com as duas
// marcadas.
//
// Para adicionar a quinta marca: um arquivo neste diretório, uma entrada em
// `brands`, um bloco `[data-marca=…]` no globals.css e a opção nova nas três
// colunas "Marca" do Notion. Nada além disso.
// ---------------------------------------------------------------------------

import { colegio } from "@/lib/brands/colegio";
import { cppem } from "@/lib/brands/cppem";
import { everton } from "@/lib/brands/everton";
import { unicive } from "@/lib/brands/unicive";
import type { Brand } from "@/lib/brands/types";

export type { Brand, SocialKey, SocialLink, FooterColumn } from "@/lib/brands/types";

export const brands = { cppem, colegio, unicive, everton } as const;

export type BrandSlug = keyof typeof brands;

/** Marca servida na raiz — `/` redireciona para ela. */
export const defaultBrandSlug: BrandSlug = "cppem";

export const brandSlugs = Object.keys(brands) as BrandSlug[];

/** `undefined` para slug desconhecido — a rota devolve 404. */
export function getBrand(slug: string): Brand | undefined {
  return brands[slug as BrandSlug];
}

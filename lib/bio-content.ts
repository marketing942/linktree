// ---------------------------------------------------------------------------
// Leitura das três databases da bio no Notion.
//
//   NOTION_LINKS_DATABASE_ID     → botões/capas
//   NOTION_PROVAS_DATABASE_ID    → aprovados e depoimentos
//   NOTION_PILARES_DATABASE_ID   → pilares / posicionamento
//
// As três são COMPARTILHADAS pelas quatro bios. O que separa o conteúdo é a
// coluna "Marca" (multi-select), com os mesmos valores dos `slug` em
// lib/brands. Toda função aqui recebe a marca — não existe leitura "global".
//
// Contrato comum: só entra o que está com Status = "Ativo" E marcado para a
// bio pedida. Qualquer falha (token ausente, id errado, Notion fora do ar,
// nenhuma linha para aquela marca) cai no conteúdo local de
// `lib/fallback-content.ts` — a bio nunca fica em branco.
//
// O schema esperado de cada database está em docs/notion.md.
// ---------------------------------------------------------------------------

import { unstable_cache } from "next/cache";
import { fallbackLinks, fallbackPillars, fallbackProofs } from "@/lib/fallback-content";
import {
  ORDER_FALLBACK,
  byOrder,
  queryAtivos,
  readCheckbox,
  readNumber,
  readRichText,
  readSelect,
  readTitle,
  readUrl,
  safeImage,
} from "@/lib/notion-props";
import type { BioLink, BioPillar, BioProof, IconKey, ProofKind } from "@/types/bio";

// Alterações no Notion aparecem na bio após esse intervalo, sem deploy.
const REVALIDATE_SECONDS = 300;

const ICON_KEYS: IconKey[] = [
  "link",
  "whatsapp",
  "instagram",
  "youtube",
  "loja",
  "curso",
  "download",
  "calendario",
  "mapa",
  "estrela",
  "alvo",
  "escudo",
  "documento",
  "usuarios",
];

function readIcon(value: unknown): IconKey {
  const raw = readSelect(value).toLowerCase();
  return (ICON_KEYS as string[]).includes(raw) ? (raw as IconKey) : "link";
}

/**
 * Registra que a aba caiu no conteúdo local por um motivo que NÃO era esperado
 * — token ausente, id errado, integração não conectada, Notion fora do ar.
 *
 * Cair no conteúdo local por projeto (a aba de provas, que mora no código) não
 * passa por aqui: seria alarme falso em toda requisição.
 */
function warnFallback(marca: string, area: string, reason: string): void {
  console.error(`[notion] ${marca}/${area}: ${reason} — usando o conteúdo local de fallback.`);
}

// ─── Links ────────────────────────────────────────────────────────────────────

async function fetchLinks(marca: string): Promise<BioLink[]> {
  const databaseId = process.env.NOTION_LINKS_DATABASE_ID;

  if (!databaseId) {
    warnFallback(marca, "links", "NOTION_LINKS_DATABASE_ID ausente");
    return fallbackLinks(marca);
  }

  try {
    const pages = await queryAtivos(databaseId, marca);
    const items: BioLink[] = [];

    for (const { id, properties: props } of pages) {
      const name = readTitle(props["Nome"]);
      const href = readUrl(props["Link"]);

      // Sem destino não existe botão. Item incompleto é ignorado em silêncio:
      // é o estado normal de uma linha que ainda está sendo escrita no Notion.
      if (!name || !href) {
        continue;
      }

      items.push({
        id,
        title: readRichText(props["Título"]) || name,
        description: readRichText(props["Descrição"]),
        href,
        cover: safeImage(readUrl(props["Capa"]), `Link "${name}"`),
        badge: readRichText(props["Selo"]),
        icon: readIcon(props["Ícone"]),
        featured: readCheckbox(props["Destaque"]),
        order: readNumber(props["Ordem"]) ?? ORDER_FALLBACK,
      });
    }

    if (items.length === 0) {
      warnFallback(marca, "links", `nenhum item Ativo marcado como "${marca}"`);
      return fallbackLinks(marca);
    }
    return items.sort(byOrder);
  } catch (error) {
    warnFallback(marca, "links", error instanceof Error ? error.message : "erro desconhecido");
    return fallbackLinks(marca);
  }
}

// ─── Provas sociais ───────────────────────────────────────────────────────────

const PROOF_KINDS: ProofKind[] = ["Aprovação", "Depoimento", "Formação"];

async function fetchProofs(marca: string): Promise<BioProof[]> {
  const databaseId = process.env.NOTION_PROVAS_DATABASE_ID;

  if (!databaseId) {
    warnFallback(marca, "provas sociais", "NOTION_PROVAS_DATABASE_ID ausente");
    return fallbackProofs(marca);
  }

  try {
    const pages = await queryAtivos(databaseId, marca);
    const items: BioProof[] = [];

    for (const { id, properties: props } of pages) {
      const name = readTitle(props["Nome"]);
      const image = safeImage(readUrl(props["Imagem"]), `Prova social "${name || id}"`);

      // Prova social é visual: sem imagem renderizável, não entra.
      if (!image) {
        continue;
      }

      const kind = readSelect(props["Tipo"]) as ProofKind;

      items.push({
        id,
        name,
        achievement: readRichText(props["Conquista"]),
        detail: readRichText(props["Detalhe"]),
        image,
        kind: PROOF_KINDS.includes(kind) ? kind : "Aprovação",
        order: readNumber(props["Ordem"]) ?? ORDER_FALLBACK,
      });
    }

    // Database vazia para esta marca é o estado NORMAL das provas: as fotos
    // moram em lib/fallback-content.ts e o Notion só existe aqui para quem
    // quiser publicar um aprovado nominal sem deploy. Por isso não avisa nada —
    // avisar seria erro falso em toda requisição de todas as bios.
    if (items.length === 0) {
      return fallbackProofs(marca);
    }
    return items.sort(byOrder);
  } catch (error) {
    warnFallback(
      marca,
      "provas sociais",
      error instanceof Error ? error.message : "erro desconhecido",
    );
    return fallbackProofs(marca);
  }
}

// ─── Pilares ──────────────────────────────────────────────────────────────────

async function fetchPillars(marca: string): Promise<BioPillar[]> {
  const databaseId = process.env.NOTION_PILARES_DATABASE_ID;

  if (!databaseId) {
    warnFallback(marca, "pilares", "NOTION_PILARES_DATABASE_ID ausente");
    return fallbackPillars(marca);
  }

  try {
    const pages = await queryAtivos(databaseId, marca);
    const items: BioPillar[] = [];

    for (const { id, properties: props } of pages) {
      const title = readTitle(props["Nome"]);
      if (!title) {
        continue;
      }

      items.push({
        id,
        title,
        description: readRichText(props["Descrição"]),
        icon: readIcon(props["Ícone"]),
        order: readNumber(props["Ordem"]) ?? ORDER_FALLBACK,
      });
    }

    // Marca sem pilares é o normal: hoje só o Colégio tem. A aba simplesmente
    // não aparece (ver app/[marca]/page.tsx). Avisar aqui seria erro falso a
    // cada requisição de três das quatro bios.
    if (items.length === 0) {
      return fallbackPillars(marca);
    }
    return items.sort(byOrder);
  } catch (error) {
    warnFallback(marca, "pilares", error instanceof Error ? error.message : "erro desconhecido");
    return fallbackPillars(marca);
  }
}

// ─── Cache ────────────────────────────────────────────────────────────────────

/**
 * Em produção, cache de 5 minutos POR MARCA. Em desenvolvimento, nenhum.
 *
 * A marca entra na chave do cache: sem isso, a primeira bio renderizada
 * serviria o próprio conteúdo para as outras três durante 5 minutos — o pior
 * tipo de bug, porque só aparece em produção e some no refresh seguinte.
 *
 * O cache do `unstable_cache` mora em `.next/cache` e sobrevive ao restart do
 * servidor. Em dev isso significa editar o Notion, dar refresh e continuar
 * vendo o conteúdo antigo por 5 minutos, sem nenhuma pista do porquê.
 */
function comCache<T>(
  fn: (marca: string) => Promise<T>,
  area: string,
): (marca: string) => Promise<T> {
  if (process.env.NODE_ENV === "development") {
    return fn;
  }

  return (marca: string) =>
    unstable_cache(() => fn(marca), [area, marca], {
      revalidate: REVALIDATE_SECONDS,
      tags: [area, `${area}:${marca}`],
    })();
}

export const getBioLinks = comCache(fetchLinks, "bio-links");
export const getBioProofs = comCache(fetchProofs, "bio-provas");
export const getBioPillars = comCache(fetchPillars, "bio-pilares");

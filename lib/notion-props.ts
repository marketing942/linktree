// ---------------------------------------------------------------------------
// Leitores de propriedade do Notion, compartilhados pelas três integrações da
// bio (links, provas sociais e pilares).
//
// Mesmo contrato usado no site principal (site-cppem/lib/notion-props.ts) — se
// um dia os dois projetos virarem um monorepo, este arquivo é o candidato
// natural a pacote compartilhado.
// ---------------------------------------------------------------------------

import type { Client } from "@notionhq/client";
import { notion } from "@/lib/notion";

/** Junta os fragmentos de um campo `rich_text` (ou `title`) em texto puro. */
export function plainText(value: unknown): string {
  if (!Array.isArray(value)) {
    return "";
  }

  return value
    .map((fragment) => (fragment as { plain_text?: string })?.plain_text ?? "")
    .join("")
    .trim();
}

export function readTitle(value: unknown): string {
  return plainText((value as { title?: unknown } | undefined)?.title);
}

export function readRichText(value: unknown): string {
  return plainText((value as { rich_text?: unknown } | undefined)?.rich_text);
}

export function readUrl(value: unknown): string {
  const url = (value as { url?: string | null } | undefined)?.url;
  return typeof url === "string" ? url.trim() : "";
}

export function readCheckbox(value: unknown): boolean {
  return Boolean((value as { checkbox?: boolean } | undefined)?.checkbox);
}

export function readNumber(value: unknown): number | null {
  const n = (value as { number?: number | null } | undefined)?.number;
  return typeof n === "number" ? n : null;
}

export function readSelect(value: unknown): string {
  const name = (value as { select?: { name?: string } | null } | undefined)?.select?.name;
  return typeof name === "string" ? name : "";
}

export function readMultiSelect(value: unknown): string[] {
  const options = (value as { multi_select?: Array<{ name?: string }> } | undefined)?.multi_select;
  if (!Array.isArray(options)) {
    return [];
  }
  return options.map((o) => o?.name).filter((n): n is string => typeof n === "string");
}

/**
 * URL do primeiro anexo de um campo `files`.
 *
 * ⚠️ Arquivo hospedado no próprio Notion devolve uma URL ASSINADA que expira em
 * cerca de 1 hora. Serve como fallback, mas um link externo estável (ImgBB,
 * Drive) é sempre preferível.
 */
export function readFileUrl(value: unknown): string {
  const files = (value as { files?: Array<Record<string, unknown>> } | undefined)?.files;
  const first = Array.isArray(files) ? files[0] : undefined;
  if (!first) {
    return "";
  }

  const external = (first.external as { url?: string } | undefined)?.url;
  const hosted = (first.file as { url?: string } | undefined)?.url;
  return (external ?? hosted ?? "").trim();
}

/**
 * Hosts de imagem permitidos — deve ficar em sincronia com `images.remotePatterns`
 * no next.config.ts. Uma URL fora desses hosts faria o next/image quebrar a
 * renderização da página inteira, então capas assim são descartadas com aviso.
 *
 * Imagens locais (`/images/...`) não passam por aqui: já são servidas por nós.
 */
export const ALLOWED_IMAGE_HOSTS = ["i.ibb.co"];

export function isSafeImage(url: string): boolean {
  if (!url) {
    return false;
  }
  if (url.startsWith("/")) {
    return true;
  }
  try {
    return ALLOWED_IMAGE_HOSTS.includes(new URL(url).hostname);
  } catch {
    return false;
  }
}

/**
 * Devolve a imagem se ela for renderizável; senão string vazia + aviso no log
 * do servidor apontando exatamente o que a equipe colou errado.
 */
export function safeImage(url: string, context: string): string {
  if (!url || isSafeImage(url)) {
    return url;
  }

  console.warn(
    `[notion] ${context}: imagem fora dos hosts permitidos (${ALLOWED_IMAGE_HOSTS.join(", ")}). ` +
      `Use o "Direct link" do ImgBB (https://i.ibb.co/...), não a página do álbum. URL recebida: ${url}`,
  );
  return "";
}

// Na API nova do Notion (SDK v5+, versão 2025-09-03), uma database tem uma ou
// mais "data sources" e a query é feita na data source — não na database.
//
// O cache é um Map POR database: com uma variável única, a segunda integração a
// resolver receberia a data source da primeira.
const dataSourceCache = new Map<string, string>();

export async function resolveDataSourceId(
  databaseId: string,
  client: Client | null = notion,
): Promise<string | null> {
  const cached = dataSourceCache.get(databaseId);
  if (cached) {
    return cached;
  }
  if (!client) {
    return null;
  }

  const database = await client.databases.retrieve({ database_id: databaseId });
  const id = (database as { data_sources?: Array<{ id: string }> }).data_sources?.[0]?.id ?? null;

  if (id) {
    dataSourceCache.set(databaseId, id);
  }

  return id;
}

/**
 * Query padrão das databases da bio: linhas com Status = Ativo E Marca
 * contendo a bio pedida.
 *
 * O filtro de Marca vai NA QUERY, não em JS, porque as três databases são
 * compartilhadas pelas quatro bios: filtrar depois significaria trazer quatro
 * vezes mais linhas em toda requisição. O preço é que renomear a coluna "Marca"
 * ou "Status" no Notion faz a API responder erro — mas aí a aba cai no fallback
 * e o motivo aparece no log e na tarja de dev, em vez de sumir em silêncio.
 *
 * Linha sem nenhuma marca não aparece em bio nenhuma. É de propósito: uma linha
 * nova, ainda sendo escrita, não pode vazar para as quatro bios de uma vez.
 *
 * A ORDENAÇÃO continua fora da query. Ordenar no Notion exigiria a coluna
 * "Ordem" com esse nome exato; ordenando em JS, uma coluna ausente só faz os
 * itens caírem para o fim da lista, sem derrubar a aba.
 */
export async function queryAtivos(
  databaseId: string,
  marca: string,
): Promise<Array<{ id: string; properties: Record<string, unknown> }>> {
  if (!notion) {
    return [];
  }

  const dataSourceId = await resolveDataSourceId(databaseId);
  if (!dataSourceId) {
    console.error(`[notion] Nenhuma data source encontrada para a database ${databaseId}.`);
    return [];
  }

  const linhas: Array<{ id: string; properties: Record<string, unknown> }> = [];
  let cursor: string | undefined;

  // Paginação obrigatória: o Notion devolve no máximo 100 por página, e com as
  // quatro bios dividindo a mesma tabela de provas sociais esse teto é atingido
  // rápido. Sem o laço, a quinta dezena de aprovados sumiria sem aviso nenhum.
  do {
    const response = await notion.dataSources.query({
      data_source_id: dataSourceId,
      start_cursor: cursor,
      filter: {
        and: [
          { property: "Status", select: { equals: "Ativo" } },
          { property: "Marca", multi_select: { contains: marca } },
        ],
      },
    });

    for (const page of response.results) {
      const properties = (page as { properties?: Record<string, unknown> }).properties ?? {};
      if (Object.keys(properties).length > 0) {
        linhas.push({ id: (page as { id: string }).id, properties });
      }
    }

    cursor = response.has_more ? (response.next_cursor ?? undefined) : undefined;
  } while (cursor);

  return linhas;
}

/** Itens sem "Ordem" preenchida vão para o fim, preservando a ordem do Notion. */
export function byOrder<T extends { order: number }>(a: T, b: T): number {
  return a.order - b.order;
}

export const ORDER_FALLBACK = Number.MAX_SAFE_INTEGER;

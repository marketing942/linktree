import { Client } from "@notionhq/client";

// Cliente do Notion usado apenas no servidor.
// O token NUNCA é exposto ao client/browser — este módulo só é importado por
// funções de data fetching que rodam em Server Components.
const token = process.env.NOTION_TOKEN;

if (!token) {
  // Não lança erro para não derrubar o build/render. Quem consome trata o
  // `null` caindo no conteúdo local de `lib/fallback-content.ts`.
  console.error("[notion] NOTION_TOKEN ausente — a bio vai usar o conteúdo local de fallback.");
}

export const notion = token ? new Client({ auth: token }) : null;

/**
 * Chaves de ícone aceitas na coluna "Ícone" do Notion.
 *
 * Quem preenche o Notion escolhe um select — o mapa de chave → ícone vive em
 * `components/ui/bio-icon.tsx`. Chave desconhecida cai no ícone genérico de
 * link, então um valor novo no Notion nunca quebra a página.
 */
export type IconKey =
  | "link"
  | "whatsapp"
  | "instagram"
  | "youtube"
  | "loja"
  | "curso"
  | "download"
  | "calendario"
  | "mapa"
  | "estrela"
  | "alvo"
  | "escudo"
  | "documento"
  | "usuarios";

export type BioLink = {
  id: string;
  /** Rótulo do botão. Cai para o "Nome" (title) quando "Título" está vazio. */
  title: string;
  description: string;
  href: string;
  /** Capa 16:9. Vazio = botão compacto em vez de card com capa. */
  cover: string;
  /** Chip curto no canto da capa/botão: "NOVO", "VAGAS ABERTAS"… */
  badge: string;
  icon: IconKey;
  /** Destaque sem capa vira botão verde sólido; com capa vira card grande. */
  featured: boolean;
  order: number;
};

export type ProofKind = "Aprovação" | "Depoimento" | "Formação";

export type BioProof = {
  id: string;
  /** Nome do aluno. */
  name: string;
  /** "APROVADO PMPE 2025", "Turma 2026"… */
  achievement: string;
  /** Linha de apoio: colocação, unidade, ano. */
  detail: string;
  image: string;
  kind: ProofKind;
  order: number;
};

export type BioPillar = {
  id: string;
  title: string;
  description: string;
  icon: IconKey;
  order: number;
};

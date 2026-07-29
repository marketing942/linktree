// ---------------------------------------------------------------------------
// Conteúdo local — o que a bio mostra quando o Notion não responde (token
// ausente, database sem id, API fora do ar) ou quando a database está vazia.
//
// Serve a dois propósitos:
//   1. a página NUNCA aparece vazia para quem clicou no link da bio;
//   2. dá para rodar `npm run dev` sem nenhuma variável de ambiente.
//
// ⚠️ Assim que as databases do Notion estiverem preenchidas, elas mandam — este
// arquivo vira só a rede de segurança.
//
// ⚠️ LINKS e PILARES aqui são ESPELHO das linhas do Notion, e precisam
// continuar sendo. Nenhum campo pode ter valor que a linha equivalente do
// Notion não tenha — uma capa inventada aqui aparece na tela como se fosse
// conteúdo publicado, e quem abrir o Notion procurando por ela não vai achar.
// Nenhum link tem `cover` porque nenhuma linha do Notion tem `Capa` preenchida.
//
// ⚠️ PROVAS SOCIAIS é a exceção deliberada: as fotos moram no repositório e
// quase nunca mudam, então o código é a fonte. Não há linha correspondente no
// Notion — e não precisa haver. Se um dia alguém cadastrar provas lá para uma
// marca, o Notion passa a mandar naquela marca automaticamente (ver
// lib/bio-content.ts), sem precisar mexer aqui.
// ---------------------------------------------------------------------------

import type { BioLink, BioPillar, BioProof } from "@/types/bio";

const linksCppem: BioLink[] = [
  {
    id: "fallback-turmas",
    title: "TURMAS PRESENCIAIS 2026",
    description: "Sala de aula, simulados e acompanhamento em Pernambuco.",
    href: "https://cppem.com.br/turmas",
    cover: "",
    badge: "VAGAS ABERTAS",
    icon: "alvo",
    featured: true,
    order: 1,
  },
  {
    id: "fallback-whatsapp",
    title: "FALAR NO WHATSAPP",
    description: "Tire suas dúvidas direto com a nossa equipe.",
    href: "https://wa.me/558173105354?text=Ol%C3%A1%21%20Vim%20pela%20bio%20do%20CPPEM",
    cover: "",
    badge: "",
    icon: "whatsapp",
    featured: true,
    order: 2,
  },
  {
    id: "fallback-qg",
    title: "QG.CPPEM",
    description: "Entre para a comunidade gratuita e receba os avisos de edital.",
    href: "https://cppem.com.br/qg",
    cover: "",
    badge: "GRATUITO",
    icon: "escudo",
    // `featured` false: espelha o Notion, onde só Turmas e WhatsApp estão com
    // "Destaque" marcado. Três botões verdes seguidos anulam o destaque.
    featured: false,
    order: 3,
  },
  {
    id: "fallback-gratuito",
    title: "MATERIAL GRATUITO",
    description: "Cadernos de questões, resumos e mapas mentais.",
    href: "https://cppem.com.br/gratuito",
    cover: "",
    badge: "",
    icon: "download",
    featured: false,
    order: 4,
  },
  {
    id: "fallback-loja",
    title: "LOJA CPPEM",
    description: "Apostilas, fardamento e itens da preparação.",
    href: "https://loja.cppem.com.br",
    cover: "",
    badge: "",
    icon: "loja",
    featured: false,
    order: 5,
  },
  {
    id: "fallback-ead",
    title: "FACULDADE EAD",
    description: "Gradue-se enquanto se prepara — parceria Unicive.",
    href: "https://contato.unicive.cppem.com.br/",
    cover: "",
    badge: "",
    icon: "curso",
    featured: false,
    order: 6,
  },
  {
    id: "fallback-mentoria",
    title: "MENTORIA INDIVIDUAL",
    description: "Plano de estudo desenhado para o seu concurso.",
    href: "https://individual.cppem.com.br/",
    cover: "",
    badge: "",
    icon: "usuarios",
    featured: false,
    order: 7,
  },
  {
    id: "fallback-supletivo",
    title: "SUPLETIVO",
    description: "Conclua o Ensino Médio e destrave sua inscrição.",
    href: "https://supletivo.cppem.com.br/",
    cover: "",
    badge: "",
    icon: "documento",
    featured: false,
    order: 8,
  },
  {
    id: "fallback-noticias",
    title: "NOTÍCIAS E EDITAIS",
    description: "Acompanhe o que sai sobre os concursos policiais.",
    href: "https://cppem.com.br/noticias",
    cover: "",
    badge: "",
    icon: "documento",
    featured: false,
    order: 9,
  },
  {
    id: "fallback-indique",
    title: "INDIQUE E GANHE",
    description: "Traga quem estuda com você e seja recompensado.",
    href: "https://links.cppem.com.br/cppem-indique",
    cover: "",
    badge: "",
    icon: "estrela",
    featured: false,
    order: 10,
  },
];

// ─── Provas sociais, por marca ────────────────────────────────────────────────
//
// Todas as fotos já estão publicadas nos sites/landings das próprias marcas —
// nenhuma foi extraída de outro lugar.
//
// `name` e `detail` ficam SEMPRE em branco: são as únicas informações que eu
// não teria como conferir, e inventar nome ou colocação de aluno é publicar
// aprovação que não existe. Quem souber preenche no Notion, e a marca passa a
// ler de lá.

/** Monta uma faixa a partir de uma lista de caminhos, com a mesma tarja. */
function faixa(
  prefixo: string,
  imagens: string[],
  achievement: string,
  kind: BioProof["kind"],
): BioProof[] {
  return imagens.map((image, index) => ({
    id: `${prefixo}-${index + 1}`,
    name: "",
    achievement,
    detail: "",
    image,
    kind,
    order: index + 1,
  }));
}

const proofsCppem: BioProof[] = [
  ...faixa(
    "cppem-aprovado",
    Array.from({ length: 14 }, (_, i) => `/images/fotos/foto${i + 1}.webp`),
    "APROVADO(A)",
    "Aprovação",
  ),
  ...faixa(
    "cppem-feedback",
    Array.from({ length: 11 }, (_, i) => `/images/feedbacks/feedback${i + 1}.webp`),
    "",
    "Depoimento",
  ),
];

// Fotos de sala de aula e convivência do MVP-Colegio-CPPEM. Sem tarja: são
// cenas da escola funcionando, não uma pessoa sendo celebrada — uma etiqueta
// "ALUNO(A)" em cima de uma foto de turma não diz nada.
const proofsColegio: BioProof[] = faixa(
  "colegio-aluno",
  Array.from({ length: 9 }, (_, i) => `/images/alunos/alunos${i + 1}.webp`),
  "",
  "Formação",
);

// Formandos da landing da Unicive. "FORMADO(A)" é a legenda que a própria
// landing usa nessas fotos.
const proofsUnicive: BioProof[] = faixa(
  "unicive-formando",
  Array.from({ length: 11 }, (_, i) => `/images/formados/formando${String(i + 1).padStart(2, "0")}.webp`),
  "FORMADO(A)",
  "Formação",
);


// ─── Por marca ────────────────────────────────────────────────────────────────
//
// Duas naturezas convivem neste mapa:
//
//   links / pillars → espelho do Notion. Só os links do CPPEM têm espelho; o
//                     resto conta com o Notion. Marca sem espelho e com o
//                     Notion fora do ar mostra o estado "nada publicado", que é
//                     honesto. PILARES é sempre vazio aqui: só o Colégio tem
//                     pilares, e eles moram no Notion.
//   proofs          → fonte única. As fotos moram no repositório e quase nunca
//                     mudam; não existe linha correspondente no Notion.
//
// O Everton fica de fora inteiro: não tem foto nem conteúdo próprio ainda.

type ConteudoLocal = {
  links: BioLink[];
  proofs: BioProof[];
  pillars: BioPillar[];
};

const porMarca: Record<string, ConteudoLocal> = {
  cppem: { links: linksCppem, proofs: proofsCppem, pillars: [] },
  colegio: { links: [], proofs: proofsColegio, pillars: [] },
  unicive: { links: [], proofs: proofsUnicive, pillars: [] },
};

export function fallbackLinks(marca: string): BioLink[] {
  return porMarca[marca]?.links ?? [];
}

export function fallbackProofs(marca: string): BioProof[] {
  return porMarca[marca]?.proofs ?? [];
}

export function fallbackPillars(marca: string): BioPillar[] {
  return porMarca[marca]?.pillars ?? [];
}

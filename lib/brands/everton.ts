import type { Brand } from "@/lib/brands/types";

// ---------------------------------------------------------------------------
// Marca pessoal. Diferente das outras três, não existe um projeto dele para
// tirar identidade — nome, números e rede vieram direto do cliente.
//
// A paleta é o ouro militar, que hoje é o tema base do :root (ver globals.css).
// O bloco [data-marca="everton"] só ajusta o tratamento da foto de fundo, que é
// de estúdio e clara.
// ---------------------------------------------------------------------------

export const everton: Brand = {
  slug: "everton",
  name: "EVERTON MOTA",
  handle: "@prof.evertonmota",
  tagline: "Mentor de futuros policiais.",
  logo: { src: "/images/logos/logoeverton.jpg", alt: "Professor Everton Mota" },
  logoRound: true,
  // O rosto dele fica na metade de cima da foto, à esquerda do centro. Sem
  // enquadramento, o recorte redondo centralizado cortaria a cabeça.
  logoFraming: { scale: 1.9, origin: "45% 0%" },
  background: "/images/backgrounds/evertonbg.jpg",
  stats: [
    { value: "15", label: "Aprovações" },
    { value: "MDT", label: "Criador do método" },
  ],
  socials: [
    {
      key: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/prof.evertonmota/",
    },
  ],
  // TODO: sem WhatsApp próprio confirmado — o botão flutuante já não existe, e
  // o contato hoje sai pelos links da bio.
  siteUrl: "https://cppem.com.br",
  footer: {
    description: "Aprovado em 15 concursos e criador do Método MDT. Direção para quem quer vestir a farda.",
    columns: [
      {
        title: "Mentoria",
        links: [
          { label: "Mentoria Individual", href: "https://individual.cppem.com.br/" },
          { label: "CPPEM Concursos", href: "https://cppem.com.br" },
        ],
      },
      {
        title: "Institucional",
        links: [
          { label: "Política de Privacidade", href: "https://cppem.com.br/politica-de-privacidade" },
        ],
      },
    ],
    legalName: "Everton Mota",
    watermark: "EVERTON",
  },
  seo: {
    title: "Everton Mota — Links Oficiais",
    description:
      "Mentor de futuros policiais, aprovado em 15 concursos e criador do Método MDT. Todos os canais em um só lugar.",
    ogImage: "/images/logos/logoeverton.jpg",
  },
};

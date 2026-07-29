import type { Brand } from "@/lib/brands/types";

// Marca pessoal. Diferente das outras três, não existia nenhum projeto dele
// para tirar identidade — só a foto que o site do CPPEM usa. Por isso:
//   - a "logo" é a foto, recortada em círculo (`logoRound`);
//   - a paleta é o dourado militar da landing de captura do CPPEM, emprestado
//     até existir identidade própria (ver [data-marca="everton"] no globals.css);
//   - redes e dados legais ficaram vazios em vez de inventados.
export const everton: Brand = {
  slug: "everton",
  name: "EVERTON MOTA",
  // TODO: confirmar o @ real dele.
  handle: "@evertonmota",
  tagline: "Mentor de aprovados em carreiras policiais.",
  logo: { src: "/images/logos/everton.webp", alt: "Everton Mota" },
  logoRound: true,
  background: "/images/backgrounds/bg-operacional.webp",
  stats: [],
  // TODO: preencher com as redes pessoais dele.
  socials: [],
  siteUrl: "https://cppem.com.br",
  footer: {
    description: "Mentoria e direção para quem quer vestir a farda.",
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
    description: "Mentoria e direção para concursos policiais. Todos os canais em um só lugar.",
    ogImage: "/images/logos/everton.webp",
  },
};

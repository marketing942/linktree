import type { Brand } from "@/lib/brands/types";

export const cppem: Brand = {
  slug: "cppem",
  name: "CPPEM CONCURSOS",
  handle: "@cppemconcursos",
  tagline: "Direcionamento e acompanhamento para Carreiras Policiais.",
  // Versão dourada do leão. A verde (logo.webp) vinha do site institucional e
  // brigava com a paleta de ouro militar adotada aqui.
  logo: { src: "/images/logos/logomarrom.webp", alt: "Logo CPPEM Concursos Públicos" },
  background: "/images/backgrounds/bgsniper.webp",
  // Dois números, não três: os dois que a marca quer que fiquem na cabeça.
  stats: [
    { value: "+14 Mil", label: "Aprovados" },
    { value: "7 anos", label: "De estrada" },
  ],
  socials: [
    {
      key: "whatsapp",
      label: "WhatsApp",
      href: "https://wa.me/558173105354?text=Ol%C3%A1%21%20Vim%20pela%20bio%20do%20CPPEM",
    },
    { key: "instagram", label: "Instagram", href: "https://www.instagram.com/cppemconcursos/" },
    { key: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@cppemconcursos" },
    { key: "youtube", label: "YouTube", href: "https://www.youtube.com/@cppemconcursos" },
    { key: "threads", label: "Threads", href: "https://www.threads.net/@cppemconcursos" },
    {
      key: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/people/Cppem-Cursos-preparatórios/61550943416378/",
    },
    { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/cppem" },
  ],
  whatsappHref: "https://wa.me/558173105354?text=Ol%C3%A1%21%20Vim%20pela%20bio%20do%20CPPEM",
  siteUrl: "https://cppem.com.br",
  footer: {
    description: "Direcionamento e acompanhamento para Carreiras Policiais.",
    columns: [
      {
        title: "Cursos",
        links: [
          { label: "Presencial", href: "https://cppem.com.br/turmas" },
          { label: "Faculdade EAD", href: "https://contato.unicive.cppem.com.br/" },
          { label: "Plano de Combate", href: "https://cppem.com.br/combate" },
        ],
      },
      {
        title: "Conteúdo",
        links: [
          { label: "Notícias", href: "https://cppem.com.br/noticias" },
          { label: "Material Gratuito", href: "https://cppem.com.br/gratuito" },
          { label: "Loja", href: "https://loja.cppem.com.br" },
        ],
      },
      {
        title: "Institucional",
        links: [
          { label: "Quem Somos", href: "https://cppem.com.br/quem-somos" },
          { label: "Política de Privacidade", href: "https://cppem.com.br/politica-de-privacidade" },
          { label: "Trabalhe Conosco", href: "https://cppem.notion.site/vagas" },
        ],
      },
    ],
    legalName: "CPPEM Concursos Públicos",
    cnpj: "57.347.872/0001-48",
    watermark: "CPPEM",
  },
  seo: {
    title: "CPPEM Concursos — Links Oficiais",
    description:
      "Todos os canais oficiais do CPPEM em um só lugar: turmas, material gratuito, WhatsApp, loja e aprovações.",
    ogImage: "/images/og/og-home.webp",
  },
};

import type { Brand } from "@/lib/brands/types";

// ---------------------------------------------------------------------------
// Fonte de tudo aqui: o site do colégio (`lib/site.ts`). Nada foi inventado —
// razão social, CNPJ, credenciamento, endereço e séries atendidas vêm do
// `siteConfig` daquele projeto.
//
// O CNPJ é o MESMO do CPPEM Concursos: é a mesma pessoa jurídica
// (CPPEM Colégio e Cursos LTDA), não um erro de cópia.
//
// Identidade visual: a do site novo (siteColegioCPPEM-Novo, rebranding 2026) —
// navy iluminado #06163a com dourado #f2b01e, em Anton/Montserrat/Inter, e o
// brasão novo. Ver [data-marca="colegio"] no globals.css.
// ---------------------------------------------------------------------------

const whatsapp =
  "https://wa.me/5581994086174?text=Ol%C3%A1%21%20Vim%20pela%20bio%20e%20quero%20saber%20sobre%20o%20Col%C3%A9gio%20CPPEM";

export const colegio: Brand = {
  slug: "colegio",
  name: "COLÉGIO CPPEM",
  handle: "@colegiocppem",
  tagline: "Escola cristã, militarizada e preparatória no centro de Caruaru-PE.",
  logo: { src: "/images/logos/logo-colegio-2026.webp", alt: "Logo Colégio CPPEM" },
  background: "/images/backgrounds/bgcolegio-papel-desktop.webp",
  backgroundMobile: "/images/backgrounds/bgcolegio-papel-mobile.webp",
  stats: [
    // Todos verificáveis no siteConfig do MVP: séries atendidas, cidade e o ano
    // das matrículas abertas.
    { value: "1º EF ao 3º EM", label: "Séries" },
    { value: "Caruaru", label: "Centro, PE" },
    { value: "2027", label: "Matrículas" },
  ],
  proof: {
    // As fotos do colégio são de sala de aula e convivência, em paisagem: são
    // a escola funcionando, não um aluno sendo celebrado. Daí o rótulo e o
    // formato diferentes do CPPEM.
    peopleLabel: "Nossos alunos",
    peopleShape: "paisagem",
  },
  socials: [
    { key: "whatsapp", label: "WhatsApp", href: whatsapp },
    { key: "instagram", label: "Instagram", href: "https://www.instagram.com/colegiocppem/" },
    // As três abaixo são as contas do próprio colégio, do `siteConfig.social` do
    // site dele — não as do CPPEM Concursos. LinkedIn e Facebook estão vazios lá.
    { key: "youtube", label: "YouTube", href: "https://www.youtube.com/@colegiocppem" },
    { key: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@colegiocppem" },
    { key: "threads", label: "Threads", href: "https://www.threads.com/@colegiocppem" },
  ],
  whatsappHref: whatsapp,
  siteUrl: "https://colegio.cppem.com.br",
  footer: {
    columns: [
      {
        title: "O Colégio",
        links: [
          { label: "Site do Colégio", href: "https://colegio.cppem.com.br" },
          { label: "Nossos Ambientes", href: "https://colegio.cppem.com.br/ambientes" },
          { label: "Reservar Vaga", href: "https://colegio.cppem.com.br#lista-de-espera" },
        ],
      },
      {
        title: "Contato",
        links: [
          { label: "WhatsApp", href: whatsapp },
          { label: "colegiocppem@gmail.com", href: "mailto:colegiocppem@gmail.com" },
          {
            label: "Praça Getúlio Vargas, 119",
            href: "https://www.google.com/maps/search/?api=1&query=Pra%C3%A7a+Presidente+Get%C3%BAlio+Vargas%2C+119%2C+Caruaru%2C+PE",
          },
        ],
      },
      {
        title: "Grupo CPPEM",
        links: [
          { label: "CPPEM Concursos", href: "https://cppem.com.br" },
          { label: "Política de Privacidade", href: "https://cppem.com.br/politica-de-privacidade" },
          { label: "Trabalhe Conosco", href: "https://cppem.notion.site/vagas" },
        ],
      },
    ],
    legalName: "CPPEM Colégio e Cursos LTDA",
    cnpj: "57.347.872/0001-48",
    watermark: "COLÉGIO",
  },
  seo: {
    title: "Colégio CPPEM — Links Oficiais",
    description:
      "Escola cristã, militarizada e preparatória em Caruaru-PE. Matrículas, ambientes e canais de atendimento em um só lugar.",
    // A arte 1200×630 do site novo (`public/og-colegio-cppem.jpg` de lá).
    ogImage: "/images/og/og-colegio.jpg",
  },
};

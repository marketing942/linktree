import type { Brand } from "@/lib/brands/types";

// ---------------------------------------------------------------------------
// Fonte de tudo aqui: captura-unicive (index.html) — posicionamento, cursos,
// duração e o argumento central ("a graduação EAD do concurseiro").
//
// A landing é uma página de captura em parceria com o CPPEM: ela não expõe
// redes sociais próprias nem CNPJ do polo, e o WhatsApp de lá é um template sem
// número. Esses campos ficaram vazios em vez de chutados — ver os TODO.
//
// Paleta e tipografia acompanham a landing — verde #22380f com dourado #e3a11b,
// em Montserrat. Ver [data-marca="unicive"] no globals.css.
// ---------------------------------------------------------------------------

export const unicive: Brand = {
  slug: "unicive",
  name: "UNICIVE CARUARU",
  // TODO: confirmar o @ real do polo antes de divulgar.
  handle: "@unicivecaruaru",
  tagline: "A graduação EAD do concurseiro — reconhecida pelo MEC, aqui em Caruaru.",
  logo: { src: "/images/logos/logo-unicive.png", alt: "Logomarca Unicive" },
  background: "/images/backgrounds/bgunicive.webp",
  stats: [
    // Os três argumentos que a própria landing usa como diferencial.
    { value: "MEC", label: "Nota máxima" },
    { value: "18 meses", label: "Tecnólogo" },
    { value: "100%", label: "De casa" },
  ],
  proof: {
    // "Formando" é o termo que a própria landing usa nas fotos ("Formado(a) da
    // UniCV"). São retratos individuais, então o formato padrão serve.
    peopleLabel: "Nossos formandos",
  },
  // TODO: preencher com as redes e o WhatsApp do polo. Sem `whatsappHref` o
  // botão flutuante não renderiza — melhor do que levar a número errado.
  socials: [],
  siteUrl: "https://contato.unicive.cppem.com.br/",
  footer: {
    description:
      "Graduação EAD reconhecida pelo MEC, pensada para quem estuda para concurso e precisa do nível superior.",
    columns: [
      {
        title: "Graduação",
        links: [
          { label: "Conhecer os cursos", href: "https://contato.unicive.cppem.com.br/" },
          { label: "Quero me inscrever", href: "https://contato.unicive.cppem.com.br/#form" },
        ],
      },
      {
        title: "Parceria",
        links: [
          { label: "CPPEM Concursos", href: "https://cppem.com.br" },
          { label: "Turmas Presenciais", href: "https://cppem.com.br/turmas" },
        ],
      },
      {
        title: "Institucional",
        links: [
          { label: "Política de Privacidade", href: "https://cppem.com.br/politica-de-privacidade" },
        ],
      },
    ],
    legalName: "Unicive Caruaru",
    // TODO: preencher com o CNPJ do polo.
    watermark: "UNICIVE",
  },
  seo: {
    title: "Unicive Caruaru — Links Oficiais",
    description:
      "Graduação EAD reconhecida pelo MEC em Caruaru-PE. Tecnólogo em 18 meses, 100% de casa. Cursos e inscrição em um só lugar.",
    ogImage: "/images/backgrounds/bgunicive.webp",
  },
};

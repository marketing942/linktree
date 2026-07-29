import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  // `standalone` é o que deixa a imagem Docker enxuta (ver Dockerfile), mas na
  // Vercel não serve para nada: ela monta o próprio empacotamento e avisa que a
  // opção é desnecessária. Condicional para os dois destinos conviverem — VPS
  // por Docker e Vercel — sem editar arquivo na hora do deploy.
  output: process.env.VERCEL ? undefined : "standalone",
  images: {
    minimumCacheTTL: 31536000,
    qualities: [75, 90],
    // Hosts externos aceitos nas capas vindas do Notion. Precisa ficar em
    // sincronia com ALLOWED_IMAGE_HOSTS em lib/notion-props.ts — a lista de lá
    // é a que impede uma URL inválida de derrubar o render.
    remotePatterns: [{ protocol: "https", hostname: "i.ibb.co" }],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },

  /**
   * Links curtos herdados do Short.io.
   *
   * `links.cppem.com.br` era um encurtador antes de ser a bio. Ao apontar o
   * domínio para cá, todo slug que vivia lá passaria a cair no 404 desta
   * aplicação — inclusive dois que estão DENTRO das próprias bios (o "Indique e
   * ganhe" do Colégio e a "Indicação" da Unicive) e um no navbar do site
   * oficial. A bio apontaria para si mesma e quebraria.
   *
   * Absorver as rotas aqui mantém tudo que já foi divulgado funcionando.
   *
   * ⚠️ Estes quatro são os que deu para observar consultando o encurtador antes
   * da virada. Se existirem outros slugs, exporte a lista no painel do Short.io
   * e acrescente aqui — o que não estiver nesta lista vira 404.
   *
   * `permanent: false` (307) de propósito: destino de link de indicação muda, e
   * um 308 fica cacheado no navegador de quem clicou.
   */
  async redirects() {
    return [
      {
        source: "/cppem-indique",
        destination: "https://viewer.cppem.com.br/indica-o-cppem-concursos",
        permanent: false,
      },
      {
        source: "/colegio-indique",
        destination: "https://viewer.cppem.com.br/indica-o-colegio-cppem",
        permanent: false,
      },
      {
        source: "/unicv-indique",
        destination: "https://viewer.cppem.com.br/indica-o-unicive-caruaru",
        permanent: false,
      },
      {
        source: "/suporte-unicive",
        destination: "https://wa.me/5581973047865",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;

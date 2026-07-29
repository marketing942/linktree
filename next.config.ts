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
};

export default nextConfig;

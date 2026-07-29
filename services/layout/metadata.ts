import type { Metadata, Viewport } from "next";
import type { Brand } from "@/lib/brands";

/**
 * Endereço público das bios. Definido no ambiente (NEXT_PUBLIC_BIO_URL) porque
 * o canonical e a imagem de OG precisam de URL absoluta — e o preview do
 * WhatsApp/Instagram é o primeiro contato de quase todo mundo com a página.
 */
const bioUrl = process.env.NEXT_PUBLIC_BIO_URL || "https://links.cppem.com.br";

/**
 * Metadata de uma marca. Cada bio tem título, descrição, canonical e imagem de
 * preview próprios — compartilhar `/colegio` no WhatsApp não pode mostrar o
 * card do CPPEM.
 */
export function buildMetadata(brand: Brand): Metadata {
  const url = `${bioUrl}/${brand.slug}`;

  return {
    metadataBase: new URL(bioUrl),
    title: brand.seo.title,
    description: brand.seo.description,
    alternates: { canonical: `/${brand.slug}` },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url,
      siteName: brand.footer.legalName,
      title: brand.seo.title,
      description: brand.seo.description,
      images: [{ url: brand.seo.ogImage, width: 1200, height: 630, alt: brand.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: brand.seo.title,
      description: brand.seo.description,
      images: [brand.seo.ogImage],
    },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  // Preto para todas: é a cor da barra do navegador no celular enquanto a
  // página carrega, e as quatro bios são escuras.
  themeColor: "#0a0a0b",
  colorScheme: "dark",
};

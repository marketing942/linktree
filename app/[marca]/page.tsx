// ---------------------------------------------------------------------------
// A bio de uma marca.
//
//   /cppem  /colegio  /unicive  /everton
//
// Server Component: as três abas são buscadas no Notion em paralelo, já
// filtradas pela marca, e chegam prontas ao cliente. O único JavaScript que o
// visitante baixa é o da troca de abas, do compartilhar e do registro de clique.
// ---------------------------------------------------------------------------

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BioBackground from "@/components/bio/bio-background";
import BioFooter from "@/components/bio/bio-footer";
import BioHero from "@/components/bio/bio-hero";
import BioTabs from "@/components/bio/bio-tabs";
import LinkList from "@/components/bio/link-list";
import PillarList from "@/components/bio/pillar-list";
import ProofShowcase from "@/components/bio/proof-showcase";
import { getBioLinks, getBioPillars, getBioProofs } from "@/lib/bio-content";
import { brandSlugs, getBrand } from "@/lib/brands";
import { buildMetadata } from "@/services/layout/metadata";

type Params = { params: Promise<{ marca: string }> };

/** As quatro bios são conhecidas no build — nenhuma delas é renderizada sob demanda. */
export function generateStaticParams() {
  return brandSlugs.map((marca) => ({ marca }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { marca } = await params;
  const brand = getBrand(marca);
  return brand ? buildMetadata(brand) : {};
}

export default async function BioPage({ params }: Params) {
  const { marca } = await params;
  const brand = getBrand(marca);

  // Slug desconhecido é 404, não a bio do CPPEM: cair na marca errada em
  // silêncio é pior do que a página não existir.
  if (!brand) {
    notFound();
  }

  // Em paralelo: uma database lenta no Notion não segura as outras duas.
  const [links, proofs, pillars] = await Promise.all([
    getBioLinks(brand.slug),
    getBioProofs(brand.slug),
    getBioPillars(brand.slug),
  ]);

  // `data-marca` aplica a paleta da marca (ver [data-marca=…] no globals.css).
  // Fica aqui e não no <html> porque o layout raiz está acima deste segmento e
  // não sabe qual bio está sendo servida.
  return (
    <div data-marca={brand.slug} className="flex min-h-full flex-1 flex-col">
      <BioBackground image={brand.background} imageMobile={brand.backgroundMobile} />

      <main className="bio-shell flex-1 pb-16">
        <BioHero brand={brand} />

        {/*
          As abas seguem o conteúdo, não uma lista fixa. Nem toda marca tem
          pilares — só o Colégio tem — e uma aba que abre em "nada publicado" é
          pior do que aba nenhuma.

          LINKS fica sempre: é o motivo de a página existir, e a bio precisa
          dizer "sem links no momento" em vez de aparecer sem nada.
        */}
        <div className="mt-8">
          <BioTabs
            tabs={[
              {
                id: "links",
                label: "Links",
                content: <LinkList links={links} brand={brand.slug} />,
              },
              ...(proofs.length > 0
                ? [
                    {
                      id: "provas",
                      label: "Provas",
                      content: <ProofShowcase proofs={proofs} brand={brand} />,
                    },
                  ]
                : []),
              ...(pillars.length > 0
                ? [
                    {
                      id: "pilares",
                      label: "Pilares",
                      content: <PillarList pillars={pillars} />,
                    },
                  ]
                : []),
            ]}
          />
        </div>
      </main>

      <BioFooter brand={brand} />
    </div>
  );
}

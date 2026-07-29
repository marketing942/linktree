import Image from "next/image";
import Link from "next/link";
import BioBackground from "@/components/bio/bio-background";
import { brands, defaultBrandSlug } from "@/lib/brands";

// Páginas de erro do layout raiz: ficam acima do segmento [marca] e não sabem
// qual bio o visitante tentou abrir. Usam a marca padrão — e precisam do
// mesmo wrapper `data-marca`, que é onde moram os tokens derivados do
// destaque (bordas, brilho, scrim). Sem ele a página fica sem borda nenhuma.
const brand = brands[defaultBrandSlug];

export default function NotFound() {
  return (
    <div data-marca={brand.slug} className="flex min-h-full flex-1 flex-col">
      <BioBackground image={brand.background} />
      <main className="bio-shell flex flex-1 flex-col items-center justify-center gap-5 py-24 text-center">
        <Image
          src={brand.logo.src}
          alt={brand.logo.alt}
          width={72}
          height={72}
          className="size-16 object-contain"
        />
        <p className="bio-eyebrow">Erro 404</p>
        <h1 className="text-2xl font-bold uppercase tracking-[0.05em]">Página não encontrada</h1>
        <p className="max-w-80 text-sm text-(--bio-ink-dim)">
          O link que você abriu não existe mais. Todos os canais oficiais estão na nossa bio.
        </p>
        <Link href="/" className="bio-link-primary rounded-xl px-6 py-3 text-sm font-bold uppercase">
          Voltar para a bio
        </Link>
      </main>
    </div>
  );
}

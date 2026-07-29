"use client";

import { useEffect } from "react";
import { brands, defaultBrandSlug } from "@/lib/brands";

// Páginas de erro do layout raiz: ficam acima do segmento [marca] e não sabem
// qual bio o visitante tentou abrir. Usam a marca padrão.
const brand = brands[defaultBrandSlug];

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[bio] erro ao renderizar a página:", error);
  }, [error]);

  return (
    <div data-marca={brand.slug} className="flex min-h-full flex-1 flex-col">
      <main className="bio-shell flex flex-1 flex-col items-center justify-center gap-5 py-24 text-center">
      <p className="bio-eyebrow">Falha temporária</p>
      <h1 className="text-2xl font-bold uppercase tracking-[0.05em]">Algo saiu do lugar</h1>
      <p className="max-w-80 text-sm text-(--bio-ink-dim)">
        Tente recarregar. Se continuar, fale com a gente no WhatsApp.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="bio-link-primary rounded-xl px-6 py-3 text-sm font-bold uppercase"
        >
          Tentar de novo
        </button>
        <a
          href={brand.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="bio-link rounded-xl px-6 py-3 text-sm font-bold uppercase text-white"
        >
          WhatsApp
        </a>
      </div>
      </main>
    </div>
  );
}

"use client";

// Compartilhar a bio: usa a folha nativa do sistema quando existe (celular) e
// cai na cópia do link no desktop. Sem `navigator.share` e sem clipboard —
// navegador antigo ou contexto inseguro — o botão simplesmente não aparece,
// em vez de dar erro no clique.

import { Check, Share2 } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";

// A capacidade do navegador não muda enquanto a página vive, então a inscrição
// é um no-op. `useSyncExternalStore` (em vez de um efeito com setState) é o que
// deixa o snapshot do servidor ser `false` sem provocar render em cascata.
const neverChanges = () => () => {};
const clientSupportsShare = () =>
  Boolean(navigator.share) || Boolean(navigator.clipboard);
const serverSupportsShare = () => false;

export default function ShareButton({ title }: { title: string }) {
  const supported = useSyncExternalStore(
    neverChanges,
    clientSupportsShare,
    serverSupportsShare,
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  if (!supported) {
    return null;
  }

  async function share() {
    const url = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // Cancelar a folha de compartilhamento cai aqui. Não é erro.
    }
  }

  return (
    <button
      type="button"
      onClick={share}
      aria-label={copied ? "Link copiado" : "Compartilhar esta página"}
      className="bio-social grid size-9 place-items-center rounded-lg"
    >
      {copied ? (
        <Check className="size-4" aria-hidden="true" />
      ) : (
        <Share2 className="size-4" aria-hidden="true" />
      )}
    </button>
  );
}

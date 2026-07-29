"use client";

// ---------------------------------------------------------------------------
// Âncora que registra o clique no dataLayer antes de sair da página.
//
// É o motivo principal de a bio ser nossa e não do Linktree: cada botão vira um
// evento no GTM/GA4 (`bio_link_click`), com o mesmo container que já mede o
// site oficial. Dá para responder "qual link da bio traz matrícula?" sem
// depender do painel de terceiro.
//
// Sem GTM carregado o push é ignorado — o clique continua funcionando.
// ---------------------------------------------------------------------------

type TrackedLinkProps = {
  href: string;
  /** Rótulo do botão, como aparece no relatório. */
  label: string;
  /** Aba de origem: links, aprovados, pilares, rodapé… */
  section: string;
  brand: string;
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
};

export default function TrackedLink({
  href,
  label,
  section,
  brand,
  className,
  children,
  ...rest
}: TrackedLinkProps) {
  function handleClick() {
    if (typeof window === "undefined") {
      return;
    }

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "bio_link_click",
      bio_brand: brand,
      bio_section: section,
      bio_label: label,
      bio_url: href,
    });
  }

  // `rel="noreferrer"` de propósito em todos: a bio é aberta dentro do
  // navegador do Instagram, e o referrer de lá não diz nada de útil.
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={handleClick}
      className={className}
      {...rest}
    >
      {children}
    </a>
  );
}

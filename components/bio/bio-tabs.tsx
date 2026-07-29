"use client";

// ---------------------------------------------------------------------------
// Abas da bio (Links · Provas · Pilares).
//
// O conteúdo das três abas chega pronto do Server Component — este arquivo só
// decide qual está visível. Nada de fetch no cliente.
//
// A aba ativa é espelhada no hash da URL para que dê para divulgar
// `link.cppem.com.br/cppem#provas` num story e a pessoa cair direto na aba certa.
// ---------------------------------------------------------------------------

import { useRef, useState, useSyncExternalStore } from "react";

export type BioTab = {
  id: string;
  label: string;
  content: React.ReactNode;
};

function subscribeToHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

const readHash = () => window.location.hash;
// No servidor o hash não existe: o HTML entregue é sempre o da primeira aba,
// então o cache do CDN continua servindo a mesma página para todo mundo. O hash
// só é aplicado depois da hidratação.
const noHash = () => "";

export default function BioTabs({ tabs }: { tabs: BioTab[] }) {
  const hash = useSyncExternalStore(subscribeToHash, readHash, noHash);
  const [chosen, setChosen] = useState<number | null>(null);
  const tablistRef = useRef<HTMLDivElement>(null);

  // Um clique manda mais que o hash — quem clicou já disse o que quer ver.
  const fromHash = tabs.findIndex((tab) => `#${tab.id}` === hash);
  const active = chosen ?? (fromHash > 0 ? fromHash : 0);

  function select(index: number) {
    setChosen(index);
    // `replaceState` em vez de mudar `location.hash`: troca a URL sem empurrar
    // a página para o topo nem poluir o histórico do voltar.
    window.history.replaceState(null, "", `#${tabs[index].id}`);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const delta = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (delta === 0) {
      return;
    }

    event.preventDefault();
    const next = (active + delta + tabs.length) % tabs.length;
    select(next);
    tablistRef.current?.querySelectorAll("button")[next]?.focus();
  }

  // Uma aba só não é uma escolha: a barra viraria um rótulo decorativo em cima
  // do próprio conteúdo. Acontece com marca que ainda não tem provas nem
  // pilares cadastrados.
  if (tabs.length <= 1) {
    return <div>{tabs[0]?.content ?? null}</div>;
  }

  return (
    <div>
      <div
        ref={tablistRef}
        role="tablist"
        aria-label="Seções da bio"
        onKeyDown={handleKeyDown}
        className="bio-tabs relative flex rounded-xl p-1"
        style={
          {
            "--bio-tab-count": tabs.length,
            "--bio-tab-index": active,
          } as React.CSSProperties
        }
      >
        <span className="bio-tab-indicator rounded-lg" aria-hidden="true" />

        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`bio-tab-${tab.id}`}
            aria-controls={`bio-panel-${tab.id}`}
            aria-selected={index === active}
            tabIndex={index === active ? 0 : -1}
            data-active={index === active}
            onClick={() => select(index)}
            className="bio-tab z-10 rounded-lg"
          >
            {tab.label}
          </button>
        ))}
      </div>

      {tabs.map((tab, index) =>
        index === active ? (
          <div
            key={tab.id}
            role="tabpanel"
            id={`bio-panel-${tab.id}`}
            aria-labelledby={`bio-tab-${tab.id}`}
            className="bio-panel mt-5"
          >
            {tab.content}
          </div>
        ) : null,
      )}
    </div>
  );
}

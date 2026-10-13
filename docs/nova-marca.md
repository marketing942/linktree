# Adicionando a quinta marca

Hoje o projeto serve quatro bios no mesmo deploy, uma por caminho:

```
link.cppem.com.br/cppem      link.cppem.com.br/unicive
link.cppem.com.br/colegio    link.cppem.com.br/everton
```

A raiz redireciona para `/cppem`. Slug desconhecido dá 404 — nunca cai na bio
errada em silêncio.

Adicionar mais uma são **cinco passos**, e o slug é o que costura todos.

---

## O slug é uma coisa só, em três lugares

Escolha um slug curto, minúsculo, sem acento. Ele é ao mesmo tempo:

1. o caminho da bio — `link.cppem.com.br/<slug>`
2. o valor da coluna `Marca` nas três databases do Notion
3. o seletor do tema — `[data-marca="<slug>"]` no `app/globals.css`

Se os três não baterem, a bio sobe vazia ou sem cor. É o erro mais comum aqui.

---

## 1. O arquivo da marca

`lib/brands/<slug>.ts`, copiando `cppem.ts` como referência:

```ts
import type { Brand } from "@/lib/brands/types";

export const novaMarca: Brand = {
  slug: "nova",
  name: "NOME DA MARCA",
  handle: "@arroba",
  tagline: "Uma linha de posicionamento.",
  logo: { src: "/images/logos/logo-nova.webp", alt: "Logo Nova Marca" },
  background: "/images/backgrounds/bg-nova.webp",
  stats: [],      // vazio some da tela — melhor que número chutado
  socials: [],    // idem
  siteUrl: "https://…",
  footer: { /* … */ },
  seo: { /* … */ },
};
```

Campos opcionais e o que acontece quando faltam:

| Campo | Ausente |
| --- | --- |
| `stats` vazio | a barra de números não renderiza |
| `socials` vazio | a fileira de redes não renderiza |
| `whatsappHref` | o botão flutuante não aparece |
| `footer.cnpj` | a linha do CNPJ não aparece |
| `logoRound` | logo fica inteira (`object-contain`); com `true`, vira disco |

**Deixe vazio o que você não confirmou.** Um CNPJ errado no rodapé é problema
jurídico, não cosmético — e um WhatsApp errado no FAB queima lead.

## 2. Registrar

Em `lib/brands/index.ts`, importe e adicione a `brands`. `generateStaticParams`,
o 404 e o `getBrand` já leem daí — não há mais nenhum lugar para tocar.

## 3. Assets em `public/`

- `images/logos/logo-<slug>.webp` — logo original, fundo transparente
- `images/backgrounds/bg-<slug>.webp` — a foto de fundo
- opcional: uma versão vertical para o celular, apontada em `backgroundMobile`.
  Só vale a pena para arte desenhada com as bordas em mente (é o caso do
  Colégio); foto comum se resolve com o corte central
- OG: se a marca não tiver arte 1200×630 própria, aponte `seo.ogImage` para a
  logo mesmo — o preview fica pior, mas não fica quebrado

## 4. A paleta

Um bloco no fim do `app/globals.css`:

```css
[data-marca="nova"] {
  --cppem: #c9a227;        /* cor de destaque */
  --cppem-hover: #d8b64a;  /* hover */
  --bio-bg: #081534;       /* fundo base */
  --bio-surface: rgba(10, 22, 52, 0.66);
  --bio-surface-strong: rgba(6, 15, 38, 0.88);
}
```

São essas cinco variáveis e só. Brilhos, bordas, sombras e a marca d'água do
rodapé derivam de `--cppem` por `color-mix` e acompanham sozinhos.

Mais duas opcionais, quando o fundo da marca pede:

```css
  --bio-bg-image-opacity: 0.22;  /* padrão 0.55 — baixe se o fundo for claro */
  font-family: var(--font-montserrat), sans-serif;  /* tipografia da marca */
```

A tipografia é o que mais denuncia bio genérica, e cada marca já tem a sua: o
CPPEM e o Everton usam Agency FB, o Colégio usa Anton nos títulos, Montserrat
nos rótulos e Inter no texto, a Unicive usa Montserrat. Para uma fonte nova: declare em `services/layout/fonts.ts`, some a
variável ao `<html>` em `app/layout.tsx` e aponte o `font-family` aqui.

Duas armadilhas:

- **Não escreva cor literal no resto do arquivo.** Um `rgba(0, 255, 1, …)` solto
  continua verde na bio nova. Se precisar de uma variação nova, use
  `color-mix(in srgb, var(--cppem) N%, transparent)`.
- **Não coloque a paleta em `:root`.** Em `:root` a última marca renderizada
  vence e as cores vazam entre as bios. O bloco tem que ser `[data-marca=…]`,
  aplicado no wrapper de `app/[marca]/page.tsx`.

Se o destaque da marca for claro a ponto de texto preto não ler bem em cima
dele, acrescente `--bio-on-accent: #ffffff;` ao bloco.

## 5. O Notion

Adicione o slug como opção da coluna `Marca` nas **três** databases (Links,
Provas Sociais, Pilares) e marque as linhas que devem aparecer na bio nova.
Detalhes em [notion.md](notion.md).

Enquanto não houver nenhuma linha marcada, as abas mostram o estado "nada
publicado", e o log do servidor registra o motivo.

---

## E se uma marca precisar de domínio próprio?

Nada no código muda. É configuração de proxy: aponte o domínio novo para o
mesmo container com um rewrite de `/` para `/<slug>`. No Traefik é um
middleware `replacePathRegex`.

O caminho continua funcionando em paralelo, então dá para migrar sem quebrar
link já publicado em story ou impresso.

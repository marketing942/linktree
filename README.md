# links-cppem

As bios das marcas — o "link da bio" do Instagram — construídas por nós em vez
de alugadas do Linktree.

Quatro bios no mesmo deploy:

| Bio | Caminho |
| --- | --- |
| CPPEM Concursos | `link.cppem.com.br/cppem` |
| Colégio CPPEM | `link.cppem.com.br/colegio` |
| Unicive Caruaru | `link.cppem.com.br/unicive` |
| Prof. Everton Mota | `link.cppem.com.br/everton` |

A raiz redireciona para `/cppem`. Slug desconhecido dá 404 — nunca cai na bio
errada em silêncio.

As três databases do Notion são **compartilhadas** pelas quatro: quem separa o
conteúdo é a coluna `Marca` (multi-select). Um link que serve duas marcas fica
numa linha só. Ver [docs/notion.md](docs/notion.md).

## Por que não Linktree

| | Linktree | Aqui |
| --- | --- | --- |
| Fundo | catálogo deles | foto da marca + grade + brilho na cor dela |
| Botões | pílula genérica | os mesmos do site oficial da marca |
| Tipografia | catálogo deles | a fonte de cada marca: Agency FB, Anton/Montserrat/Inter, Montserrat |
| Logo | recortada em círculo | inteira, dentro de um anel |
| Prova social | não existe | aba de aprovados e depoimentos |
| Posicionamento | não existe | aba de pilares (onde a marca tem) |
| Rodapé | marca d'água deles | CNPJ, razão social, política, redes |
| Medição | painel deles | nosso GTM — o mesmo container do site |
| Várias marcas | uma conta por marca | quatro bios, um deploy, uma base |

O último ponto é o que mais rende: cada clique vira um evento `bio_link_click`
no mesmo GTM que mede o site, com marca, aba, rótulo e URL. Dá para responder
"qual link da bio virou matrícula?" sem depender do painel de ninguém.

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · Tailwind CSS 4 · Notion como
CMS. Mesma stack e mesmas convenções do `site-cppem` — quem mexe em um mexe no
outro sem reaprender nada.

## Rodando

```bash
npm install
npm run dev
```

Abre em <http://localhost:3000>, que redireciona para `/cppem`. **Sem nenhuma
variável de ambiente** a página sobe com o conteúdo local de
`lib/fallback-content.ts` (só o CPPEM tem espelho local; as outras três ficam
com o estado "nada publicado").

Links e pilares de CPPEM, Colégio e Unicive já estão no Notion. As fotos da aba
PROVAS dessas três moram no código (mudam quase nunca), e o Notion assume
sozinho se alguém cadastrar uma prova lá.

Para ler do Notion, copie `.env.example` para `.env.local` e preencha. O passo a
passo das databases está em [docs/notion.md](docs/notion.md).

## Como o conteúdo chega na tela

```text
Notion (3 databases compartilhadas)
   └── lib/bio-content.ts        filtra Status = Ativo + Marca, ordena,
         │                       valida, pagina e cacheia 5 min POR MARCA
         └── app/[marca]/page.tsx  Server Component, as 3 abas em paralelo
               └── components/bio/*
```

Se qualquer etapa falhar — token ausente, id errado, Notion fora do ar,
database vazia — cai em `lib/fallback-content.ts` e registra o motivo no log do
servidor. **A bio nunca aparece em branco para quem clicou no link.**

**O cache de 5 minutos só existe em produção.** Em dev cada refresh relê o
Notion: o cache mora em `.next/cache` e sobrevive ao restart, então uma edição
no Notion demoraria 5 minutos para aparecer sem nenhuma pista do porquê.

Em `lib/fallback-content.ts` convivem duas naturezas, e vale saber qual é qual:

- **links e pilares** são um espelho do Notion. Nenhum campo pode ter valor que
  a linha equivalente não tenha — uma capa inventada lá aparece na tela como se
  fosse conteúdo publicado, e quem procurar no Notion não acha;
- **provas sociais** são a fonte. As fotos moram no repositório e quase nunca
  mudam. Cadastrar uma prova no Notion faz aquela marca passar a ler de lá.

## Estrutura

```text
app/
  page.tsx              redireciona para /cppem
  [marca]/page.tsx      a bio de uma marca
  globals.css           tema: :root é o CPPEM, [data-marca=…] são as outras
components/bio/         hero, abas, links, provas, pilares, rodapé
components/ui/          ícones
lib/
  brands/               uma marca por arquivo + o registry
  bio-content.ts        leitura das 3 databases, sempre por marca
  fallback-content.ts   conteúdo local quando o Notion não responde
  notion-props.ts       leitores de propriedade (espelha o do site oficial)
docs/
  notion.md             schema das databases, coluna Marca, capas
  nova-marca.md         adicionar a quinta marca
```

## Editando o conteúdo

Tudo pelo Notion, sem deploy — as mudanças aparecem em até 5 minutos:

- **ativar/desativar link** → coluna `Status`
- **mudar em qual bio aparece** → coluna `Marca`
- **reordenar** → coluna `Ordem`
- **trocar a capa** → coluna `Capa` (Direct link do ImgBB)
- **destacar** → marque `Destaque` ou preencha `Capa`

O que mora no código: identidade de cada marca (`lib/brands/`), links do rodapé
e paleta (`app/globals.css`).

## Deploy

Imagem Docker no GHCR, igual ao site oficial:

```bash
docker build -t ghcr.io/cppemsistemas/links-cppem:latest .
docker compose up -d
```

As variáveis do Notion são lidas em **runtime**, não no build — dá para trocar o
id de uma database no Portainer sem rebuild da imagem.

`GET /api/health` responde `{"status":"ok"}` para o health check do container.

## Mais uma marca

[docs/nova-marca.md](docs/nova-marca.md) — cinco passos. Nenhum componente tem
cor, nome ou URL fixos: tudo sai de `lib/brands/` e das variáveis CSS.

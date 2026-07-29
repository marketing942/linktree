# As três databases do Notion

As quatro bios leem três databases **compartilhadas**. Todas seguem o mesmo
contrato do site oficial:

- **só entra quem está com `Status = Ativo`** — desativar um link é trocar o
  select, não apagar a linha;
- **e com a `Marca` da bio marcada** — ver a seção logo abaixo;
- alterações aparecem na página em **até 5 minutos**, sem deploy;
- qualquer falha (token errado, id errado, Notion fora do ar, database vazia)
  cai no conteúdo local de `lib/fallback-content.ts` — a bio nunca fica vazia.

Onde ficam: `HUB - TECNOLOGIA → Sistemas SITE → Bio CPPEM (links.cppem.com.br)`,
ao lado de "Vitrine Site Cppem" e "Vitrine MATERIAIS GRATUITOS SITE".

| Database | Id (já preenchido no `.env.example`) |
| --- | --- |
| Links da Bio CPPEM | `482256083bdd42599ce63642aeab73c6` |
| Provas Sociais da Bio CPPEM | `30239dd1b44e44d9ba95f507f2b7cdea` |
| Pilares da Bio CPPEM | `694970876a0441fc97c87a2afe1f2704` |

**Links** está populada com o conteúdo real de CPPEM, Colégio e Unicive.
**Pilares** só tem os quatro do Colégio ativos — é a única marca que trabalha
com pilares. Os do CPPEM e da Unicive ficaram como `Inativo`, não apagados,
caso um dia voltem.

**Provas Sociais está vazia de propósito.** As fotos das três marcas moram no
código (`lib/fallback-content.ts`), porque são as mesmas dos sites e quase nunca
mudam — não faz sentido manter no Notion algo que ninguém vai editar.

A database continua existindo e **manda quando tiver linha**: cadastrar uma
prova social para uma marca faz aquela marca passar a ler do Notion na hora,
sem deploy e sem mexer no código. É o caminho para publicar um aprovado novo com
nome e colocação.

---

## A coluna `Marca` — como uma base serve quatro bios

As três databases são compartilhadas pelas quatro bios. A coluna **`Marca`**
(multi-select) decide onde cada linha aparece:

| Valor | Bio |
| --- | --- |
| `cppem` | links.cppem.com.br/cppem |
| `colegio` | links.cppem.com.br/colegio |
| `unicive` | links.cppem.com.br/unicive |
| `everton` | links.cppem.com.br/everton |

É **multi**-select de propósito: um link que serve mais de uma marca fica numa
linha só, com as duas marcadas. O WhatsApp da rede, a loja e o supletivo são os
casos típicos — editar em um lugar atualiza as duas bios.

Três regras que valem a pena decorar:

- **Linha sem nenhuma marca não aparece em bio nenhuma.** É proposital: uma
  linha nova, ainda sendo escrita, não pode vazar para as quatro de uma vez.
- **`Ordem` é por linha, não por marca.** Um link marcado para `cppem` e
  `colegio` ocupa a mesma posição nas duas. Se as ordens precisarem ser
  diferentes, duplique a linha e marque uma marca em cada.
- **Os valores são exatamente os slugs do código** (`lib/brands/index.ts`) e do
  tema (`[data-marca=…]` no globals.css). Renomear a opção no Notion sem trocar
  os outros dois esvazia a bio.

Para filtrar a visão só de uma marca no Notion: crie uma view com filtro
`Marca contém <slug>`.

---

## 1. Links da Bio

`NOTION_LINKS_DATABASE_ID`

| Coluna      | Tipo     | Para que serve |
| ----------- | -------- | -------------- |
| `Nome`      | title    | Nome interno. Vira o rótulo do botão se `Título` estiver vazio. **Obrigatório.** |
| `Título`    | text     | O texto que aparece no botão. |
| `Descrição` | text     | Linha de apoio, abaixo do título. Uma frase curta. |
| `Link`      | url      | Destino. **Obrigatório** — sem ele o item é ignorado. |
| `Capa`      | url      | Imagem 16:9. Preenchida, o item vira **card grande com capa**. |
| `Selo`      | text     | Chip curto: `NOVO`, `VAGAS ABERTAS`, `GRATUITO`. |
| `Ícone`     | select   | Ver lista de ícones abaixo. |
| `Destaque`  | checkbox | Sem capa, marca o botão como **verde sólido** (o CTA do site). |
| `Ordem`     | number   | Ordem de exibição, crescente. Sem valor, vai para o fim. |
| `Marca`     | multi-select | Em quais bios este link aparece. Pode marcar mais de uma. Sem marca, não aparece em nenhuma. |
| `Status`    | select   | `Ativo` · `Inativo` · `Rascunho`. |

### As três formas de botão

| O que você preenche | O que aparece |
| ------------------- | ------------- |
| `Capa` | Card grande com a imagem, título sobreposto e selo no canto |
| `Destaque` marcado, sem capa | Botão verde sólido, texto preto |
| Nada dos dois | Botão de vidro escuro, compacto |

Use com parcimônia: uma bio com tudo em destaque não tem destaque nenhum. A
regra prática é 1–3 cards com capa no topo e o resto em botão compacto.

---

## 2. Provas Sociais

`NOTION_PROVAS_DATABASE_ID`

| Coluna      | Tipo   | Para que serve |
| ----------- | ------ | -------------- |
| `Nome`      | title  | Nome do aluno. |
| `Conquista` | text   | `APROVADO PMPE 2025`, `TURMA 2026`. Vira a tarja verde. |
| `Detalhe`   | text   | Colocação, unidade, ano. |
| `Imagem`    | url    | **Obrigatório** — sem imagem o item é ignorado. |
| `Tipo`      | select | `Aprovação` · `Depoimento` · `Formação`. |
| `Ordem`     | number | Ordem de exibição. |
| `Marca`     | multi-select | Em quais bios esta prova social aparece. Pode marcar mais de uma. Sem marca, não aparece em nenhuma. |
| `Status`    | select | `Ativo` · `Inativo` · `Rascunho`. |

A aba PROVAS são **dois carrosséis infinitos** correndo em sentidos opostos —
um de pessoas, um de depoimentos. Cabe qualquer quantidade sem alongar a página,
e a velocidade na tela é a mesma com 3 ou com 30 fotos. Passar o mouse pausa (no
celular não, senão o toque deixaria parado para sempre).

`Tipo` muda o tratamento da imagem, e isso importa:

- **Aprovação / Formação** — foto recortada para caber no card (`object-cover`),
  com nome e conquista por cima.
- **Depoimento** — print de conversa. Nunca é recortado (`object-contain`, fundo
  branco), porque o texto está dentro da imagem.

O formato do card e o rótulo da faixa são **por marca**, em `brand.proof`
(`lib/brands/`):

| Marca | Rótulo | Formato |
| --- | --- | --- |
| cppem | Quem já passou | retrato 3:4 |
| colegio | Nossos alunos | paisagem 4:3 |
| unicive | Nossos formandos | retrato 3:4 |

O Colégio usa paisagem porque as fotos dele são de sala de aula e convivência —
cena, não retrato. Em 3:4 uma sala de aula vira uma fatia estreita e ilegível.

> Publicar aprovação exige autorização de imagem do aluno. O conteúdo de
> fallback usa as fotos que já estão no site oficial e **não inventa nomes nem
> colocações** — esses dados só existem se alguém digitar no Notion.

---

## 3. Pilares

`NOTION_PILARES_DATABASE_ID`

| Coluna      | Tipo   | Para que serve |
| ----------- | ------ | -------------- |
| `Nome`      | title  | Título do pilar. **Obrigatório.** |
| `Descrição` | text   | Duas a três linhas explicando o pilar. |
| `Ícone`     | select | Ver lista abaixo. |
| `Ordem`     | number | A numeração `01`, `02`, `03` na tela segue esta coluna. |
| `Marca`     | multi-select | Em quais bios este pilar aparece. Pode marcar mais de uma. Sem marca, não aparece em nenhuma. |
| `Status`    | select | `Ativo` · `Inativo` · `Rascunho`. |

Três a cinco pilares. Mais que isso vira lista de features e ninguém lê.

**A aba PILARES só aparece na bio que tem pilares cadastrados.** Hoje é só o
Colégio. Marca sem pilar não ganha uma aba vazia — e, se ela ficar com uma aba
só, a barra de abas some junto e o conteúdo ocupa a página inteira.

---

## Ícones disponíveis

Valores aceitos na coluna `Ícone` (qualquer outro cai no ícone genérico de
link, sem quebrar nada):

`link` · `whatsapp` · `instagram` · `youtube` · `loja` · `curso` · `download` ·
`calendario` · `mapa` · `estrela` · `alvo` · `escudo` · `documento` · `usuarios`

Para adicionar um ícone novo: `types/bio.ts` (a lista `IconKey`),
`lib/bio-content.ts` (a lista `ICON_KEYS`) e `components/ui/bio-icon.tsx` (o
desenho).

---

## Capas: onde hospedar

Capas e fotos precisam vir de um host liberado no `next.config.ts`. Hoje só
`i.ibb.co` está liberado — o mesmo do site oficial.

1. Suba a imagem em [imgbb.com](https://imgbb.com);
2. copie o **"Direct link"** (`https://i.ibb.co/...`), **não** a página do álbum;
3. cole na coluna `Capa` / `Imagem`.

URL de outro host é descartada com um aviso no log do servidor dizendo
exatamente qual linha está errada — o item entra sem capa em vez de derrubar a
página. Para liberar outro host, edite os dois lugares ao mesmo tempo:
`images.remotePatterns` (next.config.ts) e `ALLOWED_IMAGE_HOSTS`
(lib/notion-props.ts).

Tamanho recomendado da capa: **1200×675** (16:9).

### Caminho local também funciona

Qualquer valor começando com `/` é servido pelo próprio projeto, sem passar pela
lista de hosts. Útil para foto que já está no repositório:

```text
/images/formados/formando01.webp    ← formandos da Unicive (11)
/images/alunos/alunos1.webp         ← alunos do Colégio (9)
/images/fotos/foto1.webp            ← aprovados do CPPEM (14)
/images/feedbacks/feedback1.webp    ← prints de depoimento (11)
```

Essas pastas já estão no `public/`, copiadas dos projetos de cada marca. Para
montar a aba PROVAS de uma marca, cole o caminho na coluna `Imagem`, escolha o
`Tipo` e marque a `Marca` — sem precisar subir nada no ImgBB.

> Foto de aluno identificável exige autorização de uso de imagem, ainda que ela
> já esteja publicada em outro site da marca. As fotos que já estão no código
> vieram dos próprios sites das marcas, sem nome nem colocação — cadastrar uma
> prova nominal no Notion é assumir essa conferência.

---

## Conectar a integração

Criar a database não basta: a integração precisa de acesso a cada uma.

Na database → `•••` (canto superior direito) → **Conexões** → escolha a
integração do site. Sem isso a API responde "object not found" e a bio cai no
fallback.

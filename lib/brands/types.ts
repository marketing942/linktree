// ---------------------------------------------------------------------------
// O contrato de uma marca na bio.
//
// Tudo que é "cara da marca" mora num objeto destes: nome, logo, redes, rodapé.
// Nenhum componente tem literal de marca — todos leem daqui.
//
// As cores NÃO ficam aqui: moram no bloco `[data-marca=…]` do app/globals.css,
// porque CSS é o lugar onde `color-mix` consegue derivar brilhos e bordas a
// partir do destaque. O `slug` é o que costura os dois.
// ---------------------------------------------------------------------------

export type SocialKey =
  | "whatsapp"
  | "instagram"
  | "tiktok"
  | "youtube"
  | "threads"
  | "facebook"
  | "linkedin";

export type SocialLink = { key: SocialKey; label: string; href: string };

export type FooterColumn = {
  title: string;
  links: Array<{ label: string; href: string }>;
};

export type Brand = {
  /**
   * Identificador da marca. É três coisas ao mesmo tempo, e por isso não pode
   * mudar sem trocar as três:
   *   1. o caminho da bio      → link.cppem.com.br/<slug>
   *   2. o valor da coluna     → "Marca" nas databases do Notion
   *   3. o seletor do tema     → [data-marca="<slug>"] no globals.css
   */
  slug: string;
  /** Nome exibido abaixo da logo. */
  name: string;
  /** @handle exibido no topo. */
  handle: string;
  /** Uma linha de posicionamento, logo abaixo do nome. */
  tagline: string;
  logo: { src: string; alt: string };
  /**
   * Foto de fundo da página inteira.
   * Logo redonda/foto de pessoa fica melhor com `logoRound`.
   */
  background: string;
  /**
   * Versão vertical do fundo, para o celular. Só para arte desenhada com as
   * bordas em mente — o corte central de uma arte horizontal as jogaria fora.
   * Foto comum não precisa: o corte central resolve.
   */
  backgroundMobile?: string;
  /** Recorta a logo em círculo — para foto de pessoa, não para brasão. */
  logoRound?: boolean;
  /**
   * Enquadramento da foto redonda, quando o rosto não está no centro do arquivo.
   *
   * `scale` amplia e `origin` é o ponto que fica parado durante a ampliação —
   * então `origin: "45% 0%"` prende a borda de cima e revela só a parte
   * superior da foto, em vez de recortar no centro e decepar a cabeça.
   */
  logoFraming?: { scale: number; origin: string };
  /** Números de credibilidade exibidos no topo. Mantenha 3, ou deixe vazio. */
  stats: Array<{ value: string; label: string }>;
  /**
   * Ajustes da aba PROVAS. Cada marca prova coisas diferentes: o CPPEM mostra
   * aprovados, o Colégio mostra a escola funcionando, a Unicive mostra
   * formandos — e "Quem já passou" só faz sentido no primeiro caso.
   */
  proof?: {
    /** Rótulo da faixa de pessoas. Padrão: "Quem já passou". */
    peopleLabel?: string;
    /** Rótulo da faixa de depoimentos. Padrão: "O que eles dizem". */
    testimonialsLabel?: string;
    /**
     * Formato do card de pessoa. Padrão `retrato` (3:4), que serve para foto de
     * uma pessoa. `paisagem` (4:3) é para foto de cena — sala de aula, turma,
     * evento — que em 3:4 viraria uma fatia estreita e ilegível.
     */
    peopleShape?: "retrato" | "paisagem";
  };
  socials: SocialLink[];
  /** Botão flutuante. Sem WhatsApp definido, o botão não aparece. */
  whatsappHref?: string;
  /** Site principal da marca — usado no rodapé. */
  siteUrl: string;
  footer: {
    columns: FooterColumn[];
    legalName: string;
    /** Opcional: só preencha com o CNPJ real da entidade daquela marca. */
    cnpj?: string;
    /** Texto gigante em outline no fim do rodapé. */
    watermark: string;
  };
  seo: {
    title: string;
    description: string;
    ogImage: string;
  };
};

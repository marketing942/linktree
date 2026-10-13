// Fundo em três camadas fixas — a "cara" que o Linktree não deixa a gente ter.
//
//   1. imagem da marca, esmaecida (com versão vertical opcional no celular)
//   2. scrim + vinheta, para o texto nunca perder contraste sobre a foto
//   3. grade técnica, com máscara radial para não virar papel de parede
//
// Tudo em CSS puro e `position: fixed`: a imagem não repinta durante o scroll.

import type { CSSProperties } from "react";

export default function BioBackground({
  image,
  imageMobile,
}: {
  image: string;
  imageMobile?: string;
}) {
  // Variáveis em vez de `backgroundImage` inline: quem escolhe entre as duas é
  // uma media query no globals.css, e o navegador só baixa a que usar.
  const style = {
    "--bio-bg-image": `url(${image})`,
    "--bio-bg-image-mobile": `url(${imageMobile ?? image})`,
  } as CSSProperties;

  return (
    <>
      <div className="bio-bg-image" style={style} aria-hidden="true" />
      <div className="bio-bg-scrim" aria-hidden="true" />
      <div className="bio-bg-grid" aria-hidden="true" />
    </>
  );
}

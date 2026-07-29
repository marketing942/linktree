// Fundo em três camadas fixas — a "cara" que o Linktree não deixa a gente ter.
//
//   1. imagem da marca, esmaecida
//   2. scrim + vinheta, para o texto nunca perder contraste sobre a foto
//   3. grade técnica, com máscara radial para não virar papel de parede
//
// Tudo em CSS puro e `position: fixed`: a imagem não repinta durante o scroll.

export default function BioBackground({ image }: { image: string }) {
  return (
    <>
      <div
        className="bio-bg-image"
        style={{ backgroundImage: `url(${image})` }}
        aria-hidden="true"
      />
      <div className="bio-bg-scrim" aria-hidden="true" />
      <div className="bio-bg-grid" aria-hidden="true" />
    </>
  );
}

import { Montserrat, Rajdhani } from "next/font/google";
import localFont from "next/font/local";

/**
 * Cada marca escreve na própria tipografia — é o detalhe que mais denuncia bio
 * genérica, porque o Linktree só oferece as fontes do catálogo dele.
 *
 * As três variáveis são declaradas juntas no `<html>` (app/layout.tsx) e a
 * escolha acontece no `[data-marca=…]` do globals.css, com `font-family` no
 * wrapper de cada bio. Todas com `display: "swap"`: a bio é aberta no navegador
 * do Instagram, muitas vezes em 4G ruim, e texto invisível esperando fonte é
 * pior do que texto na fonte errada por 200ms.
 */

/** CPPEM e Everton — a mesma do site oficial, servida por nós. */
export const fonteAgencyFB = localFont({
  src: [
    { path: "../../public/fonts/AgencyFB-Regular.ttf", weight: "400", style: "normal" },
    { path: "../../public/fonts/AgencyFB-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-agency",
  display: "swap",
});

/** Colégio CPPEM — a `--font-sans` do site do colégio (MVP-Colegio-CPPEM). */
export const fonteRajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rajdhani",
  display: "swap",
});

/** Unicive Caruaru — a fonte de corpo da landing de captura. */
export const fonteMontserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

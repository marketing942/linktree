import { GoogleTagManager } from "@next/third-parties/google";
import { fonteAgencyFB, fonteAnton, fonteInter, fonteMontserrat } from "@/services/layout/fonts";
import { viewport } from "@/services/layout/metadata";
import "./globals.css";

// Título e descrição são POR MARCA — cada bio exporta os seus em
// app/[marca]/page.tsx. Aqui fica só o que é igual para as quatro.
export { viewport };

/**
 * O GTM é o MESMO container do site oficial (server-side, em
 * sgtm.cppem.com.br). Assim o clique na bio e a matrícula no site aparecem na
 * mesma jornada, em vez de virarem duas medições desconectadas.
 */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      // As variáveis são declaradas aqui; qual delas vale é decidido no
      // `[data-marca=…]` do globals.css. O layout raiz não sabe qual bio está
      // sendo servida, então declara todas.
      className={`h-full antialiased ${fonteAgencyFB.variable} ${fonteAnton.variable} ${fonteInter.variable} ${fonteMontserrat.variable}`}
    >
      <body suppressHydrationWarning className="flex min-h-full flex-col">
        <GoogleTagManager gtmScriptUrl="https://sgtm.cppem.com.br/metrics/" />
        {children}
        <noscript>
          <iframe
            src="https://sgtm.cppem.com.br/metrics/ns.html?id=GTM-PJ379FLQ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
      </body>
    </html>
  );
}

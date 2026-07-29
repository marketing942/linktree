import { redirect } from "next/navigation";
import { defaultBrandSlug } from "@/lib/brands";

/**
 * A raiz não tem bio própria — cada marca mora no próprio caminho.
 *
 * `permanent: false` (307) de propósito: se um dia a raiz virar um hub com as
 * quatro marcas, um 308 já cacheado no navegador de quem visitou continuaria
 * mandando todo mundo para o CPPEM.
 */
export default function Root() {
  redirect(`/${defaultBrandSlug}`);
}

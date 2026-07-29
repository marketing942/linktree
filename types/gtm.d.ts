// O GTM cria `window.dataLayer`. Declarar aqui evita `any` espalhado nos
// componentes que empurram eventos de clique.
export {};

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

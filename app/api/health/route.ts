// Health check do container — o mesmo contrato usado pelo site oficial, para o
// Portainer/Traefik saber se a instância subiu.

export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ status: "ok", service: "links-cppem" });
}

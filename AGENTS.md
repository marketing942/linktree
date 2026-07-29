<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# links-cppem

Quatro bios de marca no mesmo deploy. Leia o [README](README.md) antes de mexer.

Convenções herdadas do `site-cppem` (mesma stack, mesmo time):

- comentário explica **por que**, não **o que** — em português;
- nenhum literal de marca em componente: tudo sai de `lib/brands/`;
- **nenhuma cor de marca literal no `globals.css`.** Um `rgba(0, 255, 1, …)`
  solto continua verde nas outras três bios; derive de `var(--cppem)` com
  `color-mix`;
- toda leitura do Notion recebe a marca e tem fallback — nunca derruba o render;
- host de imagem novo exige editar **dois** lugares em sincronia:
  `images.remotePatterns` (next.config.ts) e `ALLOWED_IMAGE_HOSTS`
  (lib/notion-props.ts).

Um slug de marca vive em três lugares que precisam bater: a rota
(`lib/brands/index.ts`), a coluna `Marca` no Notion e o `[data-marca=…]` no
`globals.css`.

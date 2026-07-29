## =========================== TEMPLATE PADRÃO - MV8 TECH =========================== ##
# Mesmo template do site-cppem, sem os secrets de build do Supabase — a bio só
# fala com o Notion, e sempre em runtime.
ARG NODE_VERSION=22.1.0

## =========================== ETAPA 01: DEPENDÊNCIAS =========================== ##
FROM node:${NODE_VERSION}-alpine AS dependencies

WORKDIR /app

# Copia só os arquivos de package primeiro para aproveitar o cache do Docker
COPY package.json package-lock.json* ./

RUN --mount=type=cache,target=/root/.npm \
    npm ci --no-audit --no-fund

## =========================== ETAPA 02: BUILD =========================== ##
FROM node:${NODE_VERSION}-alpine AS builder

WORKDIR /app

COPY --from=dependencies /app/node_modules ./node_modules
COPY . .

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# NOTION_TOKEN e os ids das databases NÃO entram aqui de propósito: são lidos em
# runtime. Trocar o id de uma database no Portainer não exige rebuild da imagem,
# e o token nunca fica gravado numa camada.
RUN npm run build

## =========================== ETAPA 03: EXECUÇÃO =========================== ##
FROM node:${NODE_VERSION}-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"
ENV NEXT_TELEMETRY_DISABLED=1

COPY --from=builder --chown=node:node /app/public ./public

RUN mkdir .next && chown node:node .next

# Output tracing: só o necessário para rodar entra na imagem final
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static

USER node

EXPOSE 3000

CMD ["node", "server.js"]

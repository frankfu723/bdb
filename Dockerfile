# ==================================================
# DEPENDENCIES
# ==================================================

FROM node:26-bookworm-slim AS deps

WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends python3 make g++ && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./

RUN npm ci --include=dev --include=optional

# ==================================================
# BUILD
# ==================================================

FROM deps AS builder

WORKDIR /app

COPY . .

ARG NEXT_PUBLIC_SITE_REGION=cn
ARG NEXT_PUBLIC_SITE_URL=""
ARG NEXT_PUBLIC_SITE_INDEXABLE=false
ARG NEXT_PUBLIC_SITE_FAVICON=/favicon.ico
ARG NEXT_PUBLIC_SITE_APPLE_ICON=/apple-touch-icon.png

ENV DEPLOY_TARGET=docker
ENV NEXT_TELEMETRY_DISABLED=1

ENV NEXT_PUBLIC_SITE_REGION=${NEXT_PUBLIC_SITE_REGION}
ENV NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL}
ENV NEXT_PUBLIC_SITE_INDEXABLE=${NEXT_PUBLIC_SITE_INDEXABLE}
ENV NEXT_PUBLIC_SITE_FAVICON=${NEXT_PUBLIC_SITE_FAVICON}
ENV NEXT_PUBLIC_SITE_APPLE_ICON=${NEXT_PUBLIC_SITE_APPLE_ICON}

RUN npm run build

# ==================================================
# PRODUCTION RUNTIME
# ==================================================

FROM node:26-bookworm-slim AS runner

WORKDIR /app

ARG NEXT_PUBLIC_SITE_REGION=cn
ARG NEXT_PUBLIC_SITE_URL=""
ARG NEXT_PUBLIC_SITE_INDEXABLE=false
ARG NEXT_PUBLIC_SITE_FAVICON=/favicon.ico
ARG NEXT_PUBLIC_SITE_APPLE_ICON=/apple-touch-icon.png

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

ENV NEXT_PUBLIC_SITE_REGION=${NEXT_PUBLIC_SITE_REGION}
ENV NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL}
ENV NEXT_PUBLIC_SITE_INDEXABLE=${NEXT_PUBLIC_SITE_INDEXABLE}
ENV NEXT_PUBLIC_SITE_FAVICON=${NEXT_PUBLIC_SITE_FAVICON}
ENV NEXT_PUBLIC_SITE_APPLE_ICON=${NEXT_PUBLIC_SITE_APPLE_ICON}

ENV PORT=3000
ENV HOSTNAME=0.0.0.0

COPY --from=builder --chown=node:node \
  /app/.next/standalone ./

COPY --from=builder --chown=node:node \
  /app/.next/static ./.next/static

COPY --from=builder --chown=node:node \
  /app/public ./public

RUN mkdir -p .next/cache && \
    chown node:node .next .next/cache

USER node

EXPOSE 3000

CMD ["node", "server.js"]

# syntax=docker/dockerfile:1

# --- Frontend assets -------------------------------------------------------
FROM node:26-bookworm-slim AS frontend
WORKDIR /src
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build:ssr

# --- Inertia SSR server -----------------------------------------------------
FROM node:26-bookworm-slim AS ssr
WORKDIR /app
ENV NODE_ENV=production
COPY --chown=node:node package.json package-lock.json ./
RUN npm ci --omit=dev && chown -R node:node /app
COPY --from=frontend --chown=node:node /src/bootstrap/ssr ./bootstrap/ssr
USER node
EXPOSE 13714
ENTRYPOINT ["node", "bootstrap/ssr/app.js"]

# --- Go binary --------------------------------------------------------------
FROM golang:1.27-bookworm AS build
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
COPY --from=frontend /src/public/build ./public/build
RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /out/stealth .

# --- Runtime ----------------------------------------------------------------
FROM debian:bookworm-slim AS runtime
RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates curl \
    && rm -rf /var/lib/apt/lists/* \
    && useradd --uid 10001 --create-home stealth
WORKDIR /app
COPY --from=build --chown=stealth:stealth /out/stealth ./stealth
COPY --from=build --chown=stealth:stealth /src/public ./public
COPY --from=build --chown=stealth:stealth /src/storage ./storage
RUN mkdir -p storage/app storage/framework/cache storage/framework/sessions storage/framework/views storage/logs \
    && chown -R stealth:stealth /app
USER stealth
EXPOSE 8000
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD curl -fsS http://127.0.0.1:8000/up || exit 1
ENTRYPOINT ["/app/stealth"]

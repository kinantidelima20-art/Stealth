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
COPY package.json package-lock.json ./
COPY --from=frontend /src/node_modules ./node_modules
COPY --from=frontend /src/bootstrap/ssr ./bootstrap/ssr
RUN npm prune --omit=dev && chown -R node:node /app
USER node
EXPOSE 13714
ENTRYPOINT ["node", "bootstrap/ssr/app.js"]

# --- Go binary --------------------------------------------------------------
FROM golang:1.27-bookworm AS build
WORKDIR /src
COPY . .
COPY --from=frontend /src/public/build ./public/build
RUN CGO_ENABLED=0 go build -trimpath -o /out/stealth .

# --- Runtime ----------------------------------------------------------------
FROM debian:bookworm-slim AS runtime
RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates curl \
    && rm -rf /var/lib/apt/lists/* \
    && useradd --uid 10001 --create-home stealth
WORKDIR /app
COPY --from=build /out/stealth ./stealth
COPY --from=build /src/public ./public
COPY --from=build /src/storage ./storage
RUN mkdir -p storage/app storage/framework/cache storage/framework/sessions storage/framework/views storage/logs \
    && chown -R stealth:stealth /app
USER stealth
EXPOSE 8000
ENTRYPOINT ["/app/stealth"]
CMD []

# Pin to the Bun 1.x line; match the lockfile format used by `bun.lock`.
FROM oven/bun:1.4.4-alpine

WORKDIR /app

# Install dependencies first so this layer is cached across source changes.
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --production

# Only application source ships; .dockerignore keeps .env, tests and node_modules out.
COPY --chown=bun:bun . .

USER bun

CMD ["bun", "run", "index.ts"]

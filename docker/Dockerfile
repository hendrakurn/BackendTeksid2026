FROM oven/bun:latest as base

WORKDIR /app

FROM base as dependencies

COPY package.json bunfig.toml ./
RUN bun install --frozen-lockfile --production

FROM base as build

COPY package.json bunfig.toml ./
RUN bun install --frozen-lockfile

COPY src ./src
COPY tsconfig.json ./
COPY prisma ./prisma

RUN bun build ./src/index.ts --outdir ./dist --target bun

FROM base as release

ENV NODE_ENV=production

WORKDIR /app

COPY --from=dependencies /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/package.json ./
COPY --from=build /app/prisma ./prisma

EXPOSE 3000

CMD ["bun", "run", "dist/index.js"]

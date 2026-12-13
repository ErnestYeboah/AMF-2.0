FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build




# as runner
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./

RUN npm ci --omit=dev

COPY --from=builder ./app/dist ./dist
COPY --from=builder ./app/dist/services/db/migrations/*.js ./services/db/migrations/
COPY --from=builder ./app/src/views ./dist/views
COPY --from=builder ./app/public ./public
COPY --from=builder ./app/docs ./docs

EXPOSE 3000

CMD ["node", "dist/server.js"]




FROM node:24-alpine

WORKDIR /app

COPY package.json ./
COPY package-lock.json ./
RUN npm ci --omit=dev

RUN mkdir -p src/routes middlewares prisma public
COPY src/server.js ./src/server.js
COPY src/routes ./src/routes
COPY middlewares ./middlewares
COPY prisma ./prisma
COPY public ./public
COPY prismaClient.js ./
COPY prisma.config.ts ./

EXPOSE 3000

CMD ["sh", "-c", "npx prisma generate && npx prisma db push && node ./src/server.js"]

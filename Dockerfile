FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY tsconfig.json ./
COPY src ./src
COPY config ./config
RUN npm run compile

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production \
    PORT=3030 \
    HOSTNAME=0.0.0.0
COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --from=build /app/lib ./lib
COPY config ./config
COPY public ./public
USER node
EXPOSE 3030
CMD ["node", "lib/"]
